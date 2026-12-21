import { Button } from '../components/Button'
import { useDocumentTitle } from '../lib/useDocumentTitle'
import styles from './Page.module.css'

export function NotFoundPage() {
  useDocumentTitle('Lost in the snow')
  return (
    <section className={styles.lost}>
      <p className={styles.snowflake} aria-hidden="true">
        ❄
      </p>
      <h1>Lost in the snow</h1>
      <p>We couldn't find that page. The trail may have been covered by fresh snow.</p>
      <div className={styles.actions}>
        <Button to="/">Back to Home</Button>
        <Button to="/trips" variant="secondary">
          See our trips
        </Button>
      </div>
    </section>
  )
}
