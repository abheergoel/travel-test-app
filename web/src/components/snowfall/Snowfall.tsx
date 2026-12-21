import { useEffect, useRef } from 'react'
import { activeCount, createFlakes, flakeBudget, scrollIntensity, stepFlakes, type Flake } from './snowEngine'
import styles from './Snowfall.module.css'

const REDUCED_MOTION = '(prefers-reduced-motion: reduce)'
/** Share of the gap to the target intensity closed each frame: gentle both ways. */
const EASING = 0.05
const RESIZE_DEBOUNCE_MS = 150
const MAX_PIXEL_RATIO = 2

/**
 * A decorative snowfall behind every page: one fixed canvas, never in the way of
 * clicks or screen readers. It falls a little faster and thicker further down the page,
 * pauses while the tab is hidden, and shows no snow with "reduce motion" on.
 */
export function Snowfall() {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const motionQuery = window.matchMedia?.(REDUCED_MOTION)
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    // The colour comes from the --color-flake token through the CSS `color` property.
    const colour = getComputedStyle(canvas).color
    let reduced = motionQuery?.matches ?? false
    let width = 0
    let height = 0
    let flakes: Flake[] = []
    let frameId: number | null = null
    let lastTime: number | null = null
    let target = 0
    let intensity = 0
    let resizeTimer: ReturnType<typeof setTimeout> | undefined

    function readScroll() {
      target = scrollIntensity(window.scrollY, document.documentElement.scrollHeight, window.innerHeight)
    }

    function resize() {
      if (!canvas || !ctx) return
      width = window.innerWidth
      height = window.innerHeight
      const ratio = Math.min(window.devicePixelRatio || 1, MAX_PIXEL_RATIO)
      canvas.width = Math.round(width * ratio)
      canvas.height = Math.round(height * ratio)
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0)
      flakes = createFlakes(flakeBudget(width), width, height)
    }

    function clear() {
      ctx?.clearRect(0, 0, width, height)
    }

    function draw() {
      if (!ctx) return
      ctx.clearRect(0, 0, width, height)
      ctx.fillStyle = colour
      const count = activeCount(flakes.length, intensity)
      for (let i = 0; i < count; i++) {
        const flake = flakes[i]
        ctx.globalAlpha = flake.opacity
        ctx.beginPath()
        ctx.arc(flake.x, flake.y, flake.radius, 0, Math.PI * 2)
        ctx.fill()
      }
      ctx.globalAlpha = 1
    }

    function frame(time: number) {
      frameId = null
      const dt = lastTime === null ? 0 : time - lastTime
      lastTime = time
      intensity += (target - intensity) * EASING
      stepFlakes(flakes, dt, intensity, width, height)
      draw()
      canvas?.classList.add(styles.ready)
      frameId = window.requestAnimationFrame(frame)
    }

    function start() {
      if (frameId !== null || reduced || document.visibilityState === 'hidden') return
      lastTime = null
      frameId = window.requestAnimationFrame(frame)
    }

    function stop() {
      if (frameId !== null) window.cancelAnimationFrame(frameId)
      frameId = null
    }

    function onResize() {
      clearTimeout(resizeTimer)
      resizeTimer = setTimeout(() => {
        resize()
        readScroll()
        if (reduced) clear()
      }, RESIZE_DEBOUNCE_MS)
    }

    function onVisibility() {
      if (document.visibilityState === 'hidden') stop()
      else start()
    }

    function onMotionChange(event: MediaQueryListEvent) {
      reduced = event.matches
      if (reduced) {
        stop()
        clear()
        canvas?.classList.remove(styles.ready)
      } else {
        start()
      }
    }

    resize()
    readScroll()
    intensity = target
    if (reduced) clear()
    else start()

    window.addEventListener('scroll', readScroll, { passive: true })
    window.addEventListener('resize', onResize)
    document.addEventListener('visibilitychange', onVisibility)
    motionQuery?.addEventListener('change', onMotionChange)

    return () => {
      stop()
      clearTimeout(resizeTimer)
      window.removeEventListener('scroll', readScroll)
      window.removeEventListener('resize', onResize)
      document.removeEventListener('visibilitychange', onVisibility)
      motionQuery?.removeEventListener('change', onMotionChange)
    }
  }, [])

  return <canvas ref={canvasRef} className={styles.snowfall} aria-hidden="true" />
}
