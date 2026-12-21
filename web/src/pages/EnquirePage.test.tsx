import { screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it } from 'vitest'
import { renderRoute } from '../test/renderRoute'

describe('EnquirePage', () => {
  it('preselects the trip from ?trip=', () => {
    renderRoute('/enquire?trip=goa-science-coast')
    expect(screen.getByLabelText('Trip')).toHaveValue('goa-science-coast')
  })

  it('ignores an unknown ?trip=', () => {
    renderRoute('/enquire?trip=nowhere')
    expect(screen.getByLabelText('Trip')).toHaveValue('')
  })

  it('does not submit while required fields are empty', async () => {
    const user = userEvent.setup()
    renderRoute('/enquire')
    await user.click(screen.getByRole('button', { name: 'Send enquiry' }))
    expect(screen.queryByText('Thank you!')).not.toBeInTheDocument()
    expect(screen.getByLabelText('Your name')).toBeInvalid()
  })

  it('shows a thank-you message on submit', async () => {
    const user = userEvent.setup()
    renderRoute('/enquire?trip=jaipur-heritage')
    await user.type(screen.getByLabelText('Your name'), 'Test Teacher')
    await user.type(screen.getByLabelText('School'), 'Sample School')
    await user.type(screen.getByLabelText('Email'), 'teacher@example.com')
    await user.type(screen.getByLabelText('Phone'), '0000000000')
    await user.type(screen.getByLabelText('Number of students'), '30')
    await user.click(screen.getByRole('button', { name: 'Send enquiry' }))
    expect(screen.getByRole('status')).toHaveTextContent('Thank you!')
  })
})
