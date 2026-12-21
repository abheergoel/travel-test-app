import { describe, expect, it } from 'vitest'
import {
  activeCount,
  BANDS,
  createFlakes,
  flakeBudget,
  MAX_FLAKE_OPACITY,
  MAX_STEP_MS,
  scrollIntensity,
  stepFlakes,
  type Flake,
} from './snowEngine'

/** Small seeded random (mulberry32), so the tests are repeatable. */
function seeded(seed: number) {
  let a = seed
  return () => {
    a = (a + 0x6d2b79f5) | 0
    let t = Math.imul(a ^ (a >>> 15), 1 | a)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

const mean = (values: number[]) => values.reduce((sum, v) => sum + v, 0) / values.length

function bandOf(flake: Flake) {
  return BANDS.findIndex((b) => flake.radius >= b.minRadius && flake.radius <= b.maxRadius)
}

describe('createFlakes', () => {
  const flakes = createFlakes(150, 1440, 900, seeded(1))

  it('builds the asked number of flakes inside the area', () => {
    expect(flakes).toHaveLength(150)
    for (const f of flakes) {
      expect(f.x).toBeGreaterThanOrEqual(0)
      expect(f.x).toBeLessThanOrEqual(1440)
      expect(f.y).toBeGreaterThanOrEqual(0)
      expect(f.y).toBeLessThanOrEqual(900)
    }
  })

  it('has small, medium and large flakes', () => {
    const bands = new Set(flakes.map(bandOf))
    expect([...bands].sort()).toEqual([0, 1, 2])
  })

  it('makes larger flakes fall faster than smaller ones', () => {
    const speed = (band: number) => mean(flakes.filter((f) => bandOf(f) === band).map((f) => f.speed))
    expect(speed(2)).toBeGreaterThan(speed(1))
    expect(speed(1)).toBeGreaterThan(speed(0))
  })

  it('keeps every flake at or below the opacity cap', () => {
    for (const f of flakes) expect(f.opacity).toBeLessThanOrEqual(MAX_FLAKE_OPACITY)
    expect(MAX_FLAKE_OPACITY).toBeLessThanOrEqual(0.35)
  })
})

describe('stepFlakes', () => {
  const one = (): Flake[] => [{ x: 100, y: 100, radius: 2, speed: 0.05, phase: 0.5, opacity: 0.25 }]

  it('moves a flake further at intensity 1 than at 0', () => {
    const calm = one()
    const busy = one()
    stepFlakes(calm, 16, 0, 1000, 1000)
    stepFlakes(busy, 16, 1, 1000, 1000)
    expect(calm[0].y).toBeGreaterThan(100)
    expect(busy[0].y - 100).toBeGreaterThan(calm[0].y - 100)
  })

  it('drifts flakes sideways over a few steps', () => {
    const flakes = one()
    const xs = new Set<number>()
    for (let i = 0; i < 10; i++) {
      stepFlakes(flakes, 16, 0, 1000, 1000)
      xs.add(flakes[0].x)
    }
    expect(xs.size).toBeGreaterThan(1)
  })

  it('caps a long frame gap, so flakes do not jump', () => {
    const capped = one()
    const longGap = one()
    stepFlakes(capped, MAX_STEP_MS, 0, 1000, 1000)
    stepFlakes(longGap, 5000, 0, 1000, 1000)
    expect(longGap[0].y).toBeCloseTo(capped[0].y)
  })

  it('brings a flake that leaves the bottom back to the top', () => {
    const flakes: Flake[] = [{ x: 10, y: 1000, radius: 2, speed: 0.08, phase: 0, opacity: 0.25 }]
    stepFlakes(flakes, 50, 1, 500, 1000, () => 0.5)
    expect(flakes[0].y).toBeLessThan(0)
    expect(flakes[0].x).toBe(250)
  })
})

describe('activeCount', () => {
  it('draws more of the pool as intensity grows', () => {
    expect(activeCount(150, 0)).toBe(90)
    expect(activeCount(150, 0.5)).toBeGreaterThan(activeCount(150, 0))
    expect(activeCount(150, 1)).toBe(150)
    expect(activeCount(150, 2)).toBe(150)
  })
})

describe('flakeBudget', () => {
  it('uses fewer flakes on small screens', () => {
    expect(flakeBudget(375)).toBeLessThan(flakeBudget(1440))
    expect(flakeBudget(375)).toBeLessThanOrEqual(60)
  })
})

describe('scrollIntensity', () => {
  it('is 0 at the top and 1 at the bottom', () => {
    expect(scrollIntensity(0, 3000, 1000)).toBe(0)
    expect(scrollIntensity(1000, 3000, 1000)).toBe(0.5)
    expect(scrollIntensity(2000, 3000, 1000)).toBe(1)
  })

  it('is 0 when the page cannot scroll', () => {
    expect(scrollIntensity(0, 800, 1000)).toBe(0)
    expect(scrollIntensity(0, 1000, 1000)).toBe(0)
  })
})
