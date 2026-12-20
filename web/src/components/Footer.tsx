import { Link } from 'react-router-dom'
import styles from './Footer.module.css'

export function Footer() {
  const year = new Date().getFullYear()
  return (
    <footer className={styles.footer}>
      <div className={styles.inner}>
        <p className={styles.tagline}>Trailmates: learning journeys for curious students.</p>
        <ul className={styles.links}>
          <li>
            <Link to="/trips">Trips</Link>
          </li>
          <li>
            <Link to="/enquire">Enquire</Link>
          </li>
        </ul>
        <p className={styles.copy}>© {year} Trailmates</p>
      </div>
    </footer>
  )
}
