/*
 * Snowfall maths: pure functions, no React and no DOM, so they can be tested alone.
 * Sizes are in CSS pixels, speeds in CSS pixels per millisecond.
 */

export type Flake = {
  x: number
  y: number
  radius: number
  /** Fall speed in px/ms at intensity 0. */
  speed: number
  /** Phase of the sideways sine drift, in radians. */
  phase: number
  opacity: number
}

/** No flake is drawn more opaque than this, so text over the snow keeps its contrast. */
export const MAX_FLAKE_OPACITY = 0.35

/** A long gap between frames (a stall, a hidden tab) never moves flakes further than this. */
export const MAX_STEP_MS = 50

/** The site's small-screen breakpoint (see the comment in tokens.css). */
const SMALL_SCREEN = 640

type Band = { minRadius: number; maxRadius: number; minSpeed: number; maxSpeed: number; opacity: number }

/** Far, medium and near flakes: larger ones fall faster and show a little more. */
export const BANDS: readonly Band[] = [
  { minRadius: 1, maxRadius: 1.5, minSpeed: 0.02, maxSpeed: 0.03, opacity: 0.15 },
  { minRadius: 2, maxRadius: 2.5, minSpeed: 0.035, maxSpeed: 0.05, opacity: 0.25 },
  { minRadius: 3, maxRadius: 4, minSpeed: 0.06, maxSpeed: 0.08, opacity: MAX_FLAKE_OPACITY },
]

/** How far sideways a flake sways, in px, and how fast (radians per ms). */
const DRIFT_AMPLITUDE = 0.3
const DRIFT_RATE = 0.0012

function between(random: () => number, min: number, max: number) {
  return min + random() * (max - min)
}

/** Builds a fixed pool of flakes spread over the whole area, bands mixed in turn. */
export function createFlakes(count: number, width: number, height: number, random: () => number = Math.random): Flake[] {
  const flakes: Flake[] = []
  for (let i = 0; i < count; i++) {
    const band = BANDS[i % BANDS.length]
    flakes.push({
      x: random() * width,
      y: random() * height,
      radius: between(random, band.minRadius, band.maxRadius),
      speed: between(random, band.minSpeed, band.maxSpeed),
      phase: random() * Math.PI * 2,
      opacity: band.opacity,
    })
  }
  return flakes
}

/**
 * Moves every flake on by `dtMs` (capped at MAX_STEP_MS). Intensity 0–1 speeds the fall
 * up to 1.5×. A flake that leaves the bottom comes back at the top at a random x;
 * one that drifts off a side comes back on the other side.
 */
export function stepFlakes(
  flakes: Flake[],
  dtMs: number,
  intensity: number,
  width: number,
  height: number,
  random: () => number = Math.random,
): void {
  const dt = Math.min(Math.max(dtMs, 0), MAX_STEP_MS)
  const boost = 1 + 0.5 * clamp01(intensity)
  for (const flake of flakes) {
    flake.y += flake.speed * dt * boost
    flake.phase += DRIFT_RATE * dt
    flake.x += Math.sin(flake.phase) * DRIFT_AMPLITUDE * (dt / 16)
    if (flake.y - flake.radius > height) {
      flake.y = -flake.radius
      flake.x = random() * width
    }
    if (flake.x < -flake.radius) flake.x = width + flake.radius
    else if (flake.x > width + flake.radius) flake.x = -flake.radius
  }
}

/** How many flakes of the pool are drawn: 60% at intensity 0, all of them at 1. */
export function activeCount(poolSize: number, intensity: number): number {
  return Math.round(poolSize * (0.6 + 0.4 * clamp01(intensity)))
}

/** Pool size for a viewport width: fewer flakes on small screens. Tune on real devices. */
export function flakeBudget(width: number): number {
  return width < SMALL_SCREEN ? 60 : 150
}

/** 0 at the top of the page, 1 at the bottom; 0 when the page can't scroll. */
export function scrollIntensity(scrollY: number, scrollHeight: number, viewportHeight: number): number {
  const scrollable = scrollHeight - viewportHeight
  if (scrollable <= 0) return 0
  return clamp01(scrollY / scrollable)
}

function clamp01(value: number) {
  if (!(value > 0)) return 0
  return value > 1 ? 1 : value
}
