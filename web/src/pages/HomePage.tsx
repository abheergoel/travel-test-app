import { Button } from '../components/Button'
import { TripCard } from '../components/TripCard'
import { trips } from '../data/trips'
import { useDocumentTitle } from '../lib/useDocumentTitle'
import styles from './Page.module.css'

function featuredTrips() {
  const featured = trips.filter((t) => t.featured)
  return (featured.length > 0 ? featured : trips).slice(0, 3)
}

export function HomePage() {
  useDocumentTitle('')
  return (
    <>
      <section className={styles.hero}>
        <p className={styles.eyebrow}>✦ Season's greetings from Trailmates ✦</p>
        <h1>Journeys that students remember</h1>
        <p>Safe, joyful school trips across India, planned by people who love to teach and travel.</p>
        <div className={styles.actions}>
          <Button to="/trips" size="lg">
            See our trips
          </Button>
          <Button to="/enquire" size="lg" variant="secondary" className={styles.heroActionSecondary}>
            Enquire
          </Button>
        </div>
      </section>
      <section className={styles.section} aria-labelledby="featured-heading">
        <h2 id="featured-heading">Featured trips</h2>
        <ul className={styles.grid}>
          {featuredTrips().map((trip) => (
            <li key={trip.slug}>
              <TripCard trip={trip} />
            </li>
          ))}
        </ul>
      </section>
    </>
  )
}
