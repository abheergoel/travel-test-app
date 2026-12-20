import { Link } from 'react-router-dom'
import type { Trip } from '../types/trip'
import { formatAgeGroup, formatDays, formatInr } from '../lib/format'
import styles from './TripCard.module.css'

export function TripCard({ trip }: { trip: Trip }) {
  return (
    <article className={styles.card}>
      <img src={trip.image.src} alt={trip.image.alt} className={styles.image} width={600} height={400} loading="lazy" />
      <div className={styles.body}>
        <h3 className={styles.name}>
          <Link to={`/trips/${trip.slug}`} className={styles.link}>
            {trip.name}
          </Link>
        </h3>
        <p className={styles.destination}>{trip.destination}</p>
        <ul className={styles.facts}>
          <li>{formatDays(trip.days)}</li>
          <li>{formatAgeGroup(trip.ageGroup)}</li>
        </ul>
        <p className={styles.price}>
          {formatInr(trip.pricePerStudentInr)} <span className={styles.per}>per student</span>
        </p>
      </div>
    </article>
  )
}
