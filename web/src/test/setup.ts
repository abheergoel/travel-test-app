import '@testing-library/jest-dom/vitest'
import { afterEach, vi } from 'vitest'
import { cleanup } from '@testing-library/react'
import { fakeContext2D } from './fakeCanvas'

// jsdom has no scrolling; <ScrollRestoration/> calls window.scrollTo on every navigation.
window.scrollTo = vi.fn() as unknown as typeof window.scrollTo

// jsdom has no matchMedia: by default no media query matches (so "reduce motion" is off).
window.matchMedia = ((query: string) => ({
  matches: false,
  media: query,
  onchange: null,
  addEventListener: () => {},
  removeEventListener: () => {},
  addListener: () => {},
  removeListener: () => {},
  dispatchEvent: () => false,
})) as unknown as typeof window.matchMedia

// jsdom has no canvas: a small fake 2D context, enough for the snowfall layer.
HTMLCanvasElement.prototype.getContext = function getContext() {
  return fakeContext2D()
} as unknown as typeof HTMLCanvasElement.prototype.getContext

afterEach(() => {
  cleanup()
})
