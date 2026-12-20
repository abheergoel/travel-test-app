import { existsSync } from 'node:fs'
import { join } from 'node:path'
import { describe, expect, it } from 'vitest'
import { trips } from './trips'

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']

describe('sample trips', () => {
  it('has 8 trips with unique slugs', () => {
    expect(trips).toHaveLength(8)
    expect(new Set(trips.map((t) => t.slug)).size).toBe(8)
  })

  it.each(trips.map((t) => [t.slug, t]))('%s has every field filled in', (_slug, trip) => {
    expect(trip.slug).toMatch(/^[a-z0-9]+(-[a-z0-9]+)*$/)
    expect(trip.name.trim()).not.toBe('')
    expect(trip.destination.trim()).not.toBe('')
    expect(trip.summary.trim()).not.toBe('')
    expect(Number.isInteger(trip.days) && trip.days > 0).toBe(true)
    expect(trip.days).toBe(trip.itinerary.length)
    expect(Number.isInteger(trip.pricePerStudentInr) && trip.pricePerStudentInr > 0).toBe(true)
    expect(trip.months.length).toBeGreaterThan(0)
    trip.months.forEach((m) => expect(MONTHS).toContain(m))
    expect(trip.ageGroup.min).toBeGreaterThan(0)
    expect(trip.ageGroup.min).toBeLessThanOrEqual(trip.ageGroup.max)
    expect(trip.highlights.length).toBeGreaterThan(0)
    expect(trip.included.length).toBeGreaterThan(0)
    ;[...trip.highlights, ...trip.included].forEach((s) => expect(s.trim()).not.toBe(''))
    trip.itinerary.forEach((d, i) => {
      expect(d.day).toBe(i + 1)
      expect(d.title.trim()).not.toBe('')
      expect(d.description.trim()).not.toBe('')
    })
    expect(trip.image.alt.trim()).not.toBe('')
  })

  it.each(trips.map((t) => [t.slug, t]))('%s has a picture that exists', (_slug, trip) => {
    // Vite inlines small pictures as data URIs and serves larger ones from their source path.
    if (trip.image.src.startsWith('data:image/')) return
    const path = join(import.meta.dirname, '..', '..', trip.image.src.replace(/^\//, ''))
    expect(existsSync(path), path).toBe(true)
  })
})
