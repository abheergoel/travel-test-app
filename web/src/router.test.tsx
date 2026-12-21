import { screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it } from 'vitest'
import { renderRoute } from './test/renderRoute'

describe('routing', () => {
  it('opens each page from the header', async () => {
    const user = userEvent.setup()
    renderRoute('/')
    const nav = screen.getByRole('navigation', { name: 'Main' })

    await user.click(within(nav).getByRole('link', { name: 'Trips' }))
    expect(screen.getByRole('heading', { level: 1, name: 'Our trips' })).toBeInTheDocument()

    await user.click(within(nav).getByRole('link', { name: 'Enquire' }))
    expect(screen.getByRole('heading', { level: 1, name: 'Enquire' })).toBeInTheDocument()

    await user.click(within(nav).getByRole('link', { name: 'Home' }))
    expect(screen.getByRole('heading', { level: 1, name: 'Journeys that students remember' })).toBeInTheDocument()
  })

  it('opens a trip details page from a card on Trips', async () => {
    const user = userEvent.setup()
    const { router } = renderRoute('/trips')
    await user.click(screen.getByRole('link', { name: 'Ladakh Under the Stars' }))
    expect(router.state.location.pathname).toBe('/trips/ladakh-stars')
    expect(screen.getByRole('heading', { level: 1, name: 'Ladakh Under the Stars' })).toBeInTheDocument()
  })

  it.each(['/no-such-page', '/trips/no-such-trip'])('shows "Lost in the snow" for %s', (path) => {
    renderRoute(path)
    expect(screen.getByRole('heading', { level: 1, name: 'Lost in the snow' })).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'Back to Home' })).toHaveAttribute('href', '/')
    // Header and footer are still there.
    expect(screen.getByRole('navigation', { name: 'Main' })).toBeInTheDocument()
  })
})
