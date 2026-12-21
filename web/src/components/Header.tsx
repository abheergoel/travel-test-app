import { Link, NavLink } from 'react-router-dom'
import styles from './Header.module.css'

const links = [
  { to: '/', label: 'Home', end: true },
  { to: '/trips', label: 'Trips', end: false },
  { to: '/enquire', label: 'Enquire', end: false },
]

export function Header() {
  return (
    <header className={styles.header}>
      <div className={styles.inner}>
        <Link to="/" className={styles.logo}>
          <span aria-hidden="true" className={styles.star}>
            ✦
          </span>
          Trailmates
        </Link>
        <nav aria-label="Main">
          <ul className={styles.nav}>
            {links.map((link) => (
              <li key={link.to}>
                <NavLink
                  to={link.to}
                  end={link.end}
                  className={({ isActive }) => (isActive ? `${styles.link} ${styles.active}` : styles.link)}
                >
                  {link.label}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  )
}
