import { describe, expect, it } from 'vitest'
import { formatAgeGroup, formatDays, formatInr, formatMonths } from './format'

describe('format', () => {
  it('formats rupees with Indian digit grouping', () => {
    expect(formatInr(125000)).toBe('₹1,25,000')
    expect(formatInr(18500)).toBe('₹18,500')
  })

  it('formats months, age group and days', () => {
    expect(formatMonths(['Dec', 'Jan'])).toBe('Dec, Jan')
    expect(formatAgeGroup({ min: 12, max: 15 })).toBe('Ages 12–15')
    expect(formatDays(1)).toBe('1 day')
    expect(formatDays(5)).toBe('5 days')
  })
})
