import { TripCard } from '../components/TripCard'
import { trips } from '../data/trips'
import { useDocumentTitle } from '../lib/useDocumentTitle'
import styles from './Page.module.css'

export function TripsPage() {
  useDocumentTitle('Trips')
  return (
    <>
      <h1>Our trips</h1>
      <p className={styles.lead}>Eight student journeys across India. Pick one to see the day-by-day plan.</p>
      <ul className={styles.grid}>
        {trips.map((trip) => (
          <li key={trip.slug}>
            <TripCard trip={trip} />
          </li>
        ))}
      </ul>
    </>
  )
}
