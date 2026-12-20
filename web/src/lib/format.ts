import type { Month, Trip } from '../types/trip'

const inr = new Intl.NumberFormat('en-IN', {
  style: 'currency',
  currency: 'INR',
  maximumFractionDigits: 0,
})

export function formatInr(amount: number): string {
  return inr.format(amount)
}

export function formatMonths(months: Month[]): string {
  return months.join(', ')
}

export function formatAgeGroup(ageGroup: Trip['ageGroup']): string {
  return `Ages ${ageGroup.min}–${ageGroup.max}`
}

export function formatDays(days: number): string {
  return days === 1 ? '1 day' : `${days} days`
}
