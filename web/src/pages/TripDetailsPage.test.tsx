import { screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { trips } from '../data/trips'
import { formatAgeGroup, formatInr, formatMonths } from '../lib/format'
import { renderRoute } from '../test/renderRoute'

describe('TripDetailsPage', () => {
  it('shows every field of a trip', () => {
    const trip = trips[0]
    renderRoute(`/trips/${trip.slug}`)
    expect(screen.getByRole('heading', { level: 1, name: trip.name })).toBeInTheDocument()
    expect(screen.getByText(trip.destination)).toBeInTheDocument()
    expect(screen.getByText(`${trip.days} days`)).toBeInTheDocument()
    expect(screen.getByText(formatInr(trip.pricePerStudentInr))).toBeInTheDocument()
    expect(screen.getByText(formatMonths(trip.months))).toBeInTheDocument()
    expect(screen.getByText(formatAgeGroup(trip.ageGroup))).toBeInTheDocument()
    expect(screen.getByText(trip.summary)).toBeInTheDocument()
    trip.highlights.forEach((h) => expect(screen.getByText(h)).toBeInTheDocument())
    trip.itinerary.forEach((d) => {
      expect(screen.getByText(`Day ${d.day}: ${d.title}`)).toBeInTheDocument()
      expect(screen.getByText(d.description)).toBeInTheDocument()
    })
    trip.included.forEach((i) => expect(screen.getByText(i)).toBeInTheDocument())
    expect(screen.getByRole('img', { name: trip.image.alt })).toHaveAttribute('src', trip.image.src)
    expect(screen.getByRole('link', { name: 'Enquire about this trip' })).toHaveAttribute(
      'href',
      `/enquire?trip=${trip.slug}`,
    )
    expect(document.title).toBe(`${trip.name} | Trailmates`)
  })
})
