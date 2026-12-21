import { useParams } from 'react-router-dom'
import { Button } from '../components/Button'
import { findTrip } from '../data/trips'
import { formatAgeGroup, formatDays, formatInr, formatMonths } from '../lib/format'
import { useDocumentTitle } from '../lib/useDocumentTitle'
import { NotFoundPage } from './NotFoundPage'
import styles from './Page.module.css'

export function TripDetailsPage() {
  const { slug } = useParams()
  const trip = findTrip(slug)
  if (!trip) return <NotFoundPage />
  return <TripDetails slug={trip.slug} />
}

function TripDetails({ slug }: { slug: string }) {
  const trip = findTrip(slug)!
  useDocumentTitle(trip.name)
  return (
    <article>
      <img src={trip.image.src} alt={trip.image.alt} className={styles.detailImage} width={600} height={400} />
      <h1 className={styles.section}>{trip.name}</h1>
      <p className={styles.lead}>{trip.destination}</p>

      <dl className={styles.facts}>
        <div>
          <dt>Length</dt>
          <dd>{formatDays(trip.days)}</dd>
        </div>
        <div>
          <dt>Price per student</dt>
          <dd>{formatInr(trip.pricePerStudentInr)}</dd>
        </div>
        <div>
          <dt>Runs in</dt>
          <dd>{formatMonths(trip.months)}</dd>
        </div>
        <div>
          <dt>Age group</dt>
          <dd>{formatAgeGroup(trip.ageGroup)}</dd>
        </div>
      </dl>

      <p className={`${styles.section} ${styles.narrow}`}>{trip.summary}</p>

      <section className={styles.section} aria-labelledby="highlights-heading">
        <h2 id="highlights-heading">Highlights</h2>
        <ul className={styles.list}>
          {trip.highlights.map((h) => (
            <li key={h}>{h}</li>
          ))}
        </ul>
      </section>

      <section className={styles.section} aria-labelledby="plan-heading">
        <h2 id="plan-heading">Day-by-day plan</h2>
        <ol className={styles.list}>
          {trip.itinerary.map((d) => (
            <li key={d.day}>
              <span className={styles.dayTitle}>
                Day {d.day}: {d.title}
              </span>
              <br />
              {d.description}
            </li>
          ))}
        </ol>
      </section>

      <section className={styles.section} aria-labelledby="included-heading">
        <h2 id="included-heading">What is included</h2>
        <ul className={styles.list}>
          {trip.included.map((i) => (
            <li key={i}>{i}</li>
          ))}
        </ul>
      </section>

      <div className={styles.section}>
        <Button to={`/enquire?trip=${trip.slug}`} size="lg">
          Enquire about this trip
        </Button>
      </div>
    </article>
  )
}
