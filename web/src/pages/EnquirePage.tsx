import { useState, type FormEvent } from 'react'
import { useSearchParams } from 'react-router-dom'
import { Button } from '../components/Button'
import { findTrip, trips } from '../data/trips'
import { useDocumentTitle } from '../lib/useDocumentTitle'
import type { Month } from '../types/trip'
import styles from './Page.module.css'

const MONTHS: Month[] = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']

export function EnquirePage() {
  useDocumentTitle('Enquire')
  const [searchParams] = useSearchParams()
  const preselected = findTrip(searchParams.get('trip') ?? undefined)?.slug ?? ''
  const [sent, setSent] = useState(false)

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    // No backend yet: nothing is sent or stored. A later ticket connects this form to an API.
    setSent(true)
  }

  return (
    <div className={styles.narrow}>
      <h1>Enquire</h1>
      <p className={styles.lead}>Tell us about your group and we'll plan the trip with you.</p>

      {sent ? (
        <div className={styles.thanks} role="status">
          <h2>Thank you!</h2>
          <p>We have your enquiry and will get back to you soon.</p>
        </div>
      ) : (
        <form className={styles.form} onSubmit={handleSubmit}>
          <div className={styles.field}>
            <label htmlFor="name">Your name</label>
            <input id="name" name="name" required autoComplete="name" />
          </div>
          <div className={styles.field}>
            <label htmlFor="school">School</label>
            <input id="school" name="school" required autoComplete="organization" />
          </div>
          <div className={styles.field}>
            <label htmlFor="email">Email</label>
            <input id="email" name="email" type="email" required autoComplete="email" />
          </div>
          <div className={styles.field}>
            <label htmlFor="phone">Phone</label>
            <input id="phone" name="phone" type="tel" required autoComplete="tel" />
          </div>
          <div className={styles.field}>
            <label htmlFor="trip">Trip</label>
            <select id="trip" name="trip" required defaultValue={preselected}>
              <option value="" disabled>
                Choose a trip
              </option>
              {trips.map((t) => (
                <option key={t.slug} value={t.slug}>
                  {t.name}
                </option>
              ))}
            </select>
          </div>
          <div className={styles.field}>
            <label htmlFor="students">Number of students</label>
            <input id="students" name="students" type="number" min={1} required inputMode="numeric" />
          </div>
          <div className={styles.field}>
            <label htmlFor="month">Preferred month</label>
            <select id="month" name="month" defaultValue="">
              <option value="">No preference</option>
              {MONTHS.map((m) => (
                <option key={m} value={m}>
                  {m}
                </option>
              ))}
            </select>
          </div>
          <div className={styles.field}>
            <label htmlFor="message">Message</label>
            <textarea id="message" name="message" rows={4} />
          </div>
          <div>
            <Button type="submit" size="lg">
              Send enquiry
            </Button>
          </div>
        </form>
      )}
    </div>
  )
}
