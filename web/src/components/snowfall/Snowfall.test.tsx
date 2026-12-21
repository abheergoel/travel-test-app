import { readFileSync } from 'node:fs'
import { join } from 'node:path'
import { act, render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { fakeContext2D, type FakeContext2D } from '../../test/fakeCanvas'
import { renderRoute } from '../../test/renderRoute'
import { Snowfall } from './Snowfall'

const here = import.meta.dirname

/** A controllable "reduce motion" media query. */
function mockReducedMotion(initial: boolean) {
  const listeners = new Set<(event: MediaQueryListEvent) => void>()
  const query = {
    matches: initial,
    media: '(prefers-reduced-motion: reduce)',
    addEventListener: (_type: string, fn: (event: MediaQueryListEvent) => void) => listeners.add(fn),
    removeEventListener: (_type: string, fn: (event: MediaQueryListEvent) => void) => listeners.delete(fn),
  }
  vi.spyOn(window, 'matchMedia').mockReturnValue(query as unknown as MediaQueryList)
  return {
    change(matches: boolean) {
      query.matches = matches
      act(() => listeners.forEach((fn) => fn({ matches } as MediaQueryListEvent)))
    },
  }
}

/** Frames are queued, never run on their own; `runFrame` runs the queued ones. */
function mockFrames() {
  let nextId = 1
  let time = 0
  const queued = new Map<number, FrameRequestCallback>()
  const request = vi.spyOn(window, 'requestAnimationFrame').mockImplementation((cb) => {
    const id = nextId++
    queued.set(id, cb)
    return id
  })
  const cancel = vi.spyOn(window, 'cancelAnimationFrame').mockImplementation((id) => {
    queued.delete(id)
  })
  return {
    request,
    cancel,
    pending: () => queued.size,
    runFrame() {
      time += 16
      const callbacks = [...queued.values()]
      queued.clear()
      act(() => callbacks.forEach((cb) => cb(time)))
    },
  }
}

function mockContext() {
  const ctx = fakeContext2D()
  vi.spyOn(HTMLCanvasElement.prototype, 'getContext').mockReturnValue(ctx as unknown as CanvasRenderingContext2D)
  return ctx
}

function setVisibility(state: DocumentVisibilityState) {
  Object.defineProperty(document, 'visibilityState', { configurable: true, get: () => state })
  act(() => {
    document.dispatchEvent(new Event('visibilitychange'))
  })
}

function snowCanvas() {
  const canvases = document.querySelectorAll('canvas.snowfall')
  expect(canvases).toHaveLength(1)
  return canvases[0] as HTMLCanvasElement
}

afterEach(() => {
  vi.restoreAllMocks()
  // Back to jsdom's own visibilityState getter.
  delete (document as unknown as Record<string, unknown>).visibilityState
})

describe('Snowfall on every page', () => {
  it.each(['/', '/trips', '/trips/ladakh-stars', '/enquire', '/no-such-page'])('is behind %s', (path) => {
    renderRoute(path)
    expect(screen.getByRole('heading', { level: 1 })).toBeInTheDocument()
    snowCanvas()
  })

  it('stays the same canvas when the visitor navigates', async () => {
    const user = userEvent.setup()
    renderRoute('/')
    const before = snowCanvas()
    await user.click(within(screen.getByRole('navigation', { name: 'Main' })).getByRole('link', { name: 'Trips' }))
    expect(screen.getByRole('heading', { level: 1, name: 'Our trips' })).toBeInTheDocument()
    expect(snowCanvas()).toBe(before)
  })
})

describe('Snowfall never gets in the way', () => {
  it('is hidden from screen readers', () => {
    renderRoute('/')
    expect(snowCanvas()).toHaveAttribute('aria-hidden', 'true')
  })

  it('takes no clicks and sits behind the content', () => {
    // jsdom applies no CSS, so check the rules themselves.
    const snowCss = readFileSync(join(here, 'Snowfall.module.css'), 'utf8')
    expect(snowCss).toMatch(/pointer-events:\s*none/)
    expect(snowCss).toMatch(/z-index:\s*-1/)
    expect(snowCss).toMatch(/position:\s*fixed/)
    const layoutCss = readFileSync(join(here, '..', 'Layout.module.css'), 'utf8')
    expect(layoutCss).toMatch(/isolation:\s*isolate/)
  })
})

describe('Snowfall animation', () => {
  let ctx: FakeContext2D
  beforeEach(() => {
    ctx = mockContext()
  })

  it('draws flakes and fades in after the first frame', () => {
    mockReducedMotion(false)
    const frames = mockFrames()
    render(<Snowfall />)
    const canvas = snowCanvas()
    expect(frames.request).toHaveBeenCalledTimes(1)
    expect(canvas).not.toHaveClass('ready')
    frames.runFrame()
    expect(ctx.arc).toHaveBeenCalled()
    expect(canvas).toHaveClass('ready')
    expect(frames.pending()).toBe(1)
  })

  it('draws more flakes further down the page', () => {
    mockReducedMotion(false)
    const frames = mockFrames()
    Object.defineProperty(document.documentElement, 'scrollHeight', { configurable: true, value: 3000 })
    render(<Snowfall />)
    frames.runFrame()
    const atTop = ctx.arc.mock.calls.length

    ctx.arc.mockClear()
    act(() => {
      window.scrollY = 3000 - window.innerHeight
      window.dispatchEvent(new Event('scroll'))
    })
    for (let i = 0; i < 120; i++) frames.runFrame()
    ctx.arc.mockClear()
    frames.runFrame()
    const atBottom = ctx.arc.mock.calls.length
    expect(atBottom).toBeGreaterThan(atTop)

    // Back to the top: calmer again.
    act(() => {
      window.scrollY = 0
      window.dispatchEvent(new Event('scroll'))
    })
    for (let i = 0; i < 120; i++) frames.runFrame()
    ctx.arc.mockClear()
    frames.runFrame()
    expect(ctx.arc.mock.calls.length).toBe(atTop)

    delete (document.documentElement as unknown as Record<string, unknown>).scrollHeight
    window.scrollY = 0
  })

  it('pauses while the tab is hidden and starts again when it is shown', () => {
    mockReducedMotion(false)
    const frames = mockFrames()
    render(<Snowfall />)
    frames.runFrame()
    expect(frames.pending()).toBe(1)

    frames.request.mockClear()
    setVisibility('hidden')
    expect(frames.cancel).toHaveBeenCalled()
    expect(frames.pending()).toBe(0)
    expect(frames.request).not.toHaveBeenCalled()

    setVisibility('visible')
    expect(frames.request).toHaveBeenCalledTimes(1)
    expect(frames.pending()).toBe(1)
  })

  it('stops every frame and listener when it unmounts', () => {
    mockReducedMotion(false)
    const frames = mockFrames()
    const { unmount } = render(<Snowfall />)
    unmount()
    expect(frames.pending()).toBe(0)
    setVisibility('visible')
    expect(frames.pending()).toBe(0)
  })
})

describe('Snowfall with "reduce motion" on', () => {
  let ctx: FakeContext2D
  beforeEach(() => {
    ctx = mockContext()
  })

  it('shows no snow and starts no animation', () => {
    mockReducedMotion(true)
    const frames = mockFrames()
    render(<Snowfall />)
    expect(frames.request).not.toHaveBeenCalled()
    expect(ctx.arc).not.toHaveBeenCalled()
    expect(snowCanvas()).not.toHaveClass('ready')

    // Showing the tab again does not start it either.
    setVisibility('visible')
    expect(frames.request).not.toHaveBeenCalled()
  })

  it('stops and clears the snow when the setting is turned on', () => {
    const motion = mockReducedMotion(false)
    const frames = mockFrames()
    render(<Snowfall />)
    frames.runFrame()
    const canvas = snowCanvas()
    expect(canvas).toHaveClass('ready')

    ctx.clearRect.mockClear()
    motion.change(true)
    expect(frames.cancel).toHaveBeenCalled()
    expect(frames.pending()).toBe(0)
    expect(ctx.clearRect).toHaveBeenCalled()
    expect(canvas).not.toHaveClass('ready')
  })

  it('starts the snow when the setting is turned off', () => {
    const motion = mockReducedMotion(true)
    const frames = mockFrames()
    render(<Snowfall />)
    motion.change(false)
    expect(frames.request).toHaveBeenCalledTimes(1)
  })
})
