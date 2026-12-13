import Button from '../components/common/Button';
import usePageMeta from '../hooks/usePageMeta';
import styles from './NotFound.module.css';

export default function NotFound() {
  usePageMeta('Page not found | Vishraya Global Ventures', 'The page you are looking for could not be found.', {
    noindex: true,
  });

  return (
    <section className={styles.page}>
      <div className="container">
        <p className={`gold ${styles.code}`} aria-hidden="true">404</p>
        <h1 className={styles.title}>Page not found</h1>
        <p className={`lede ${styles.text}`}>
          The page you are looking for may have moved or no longer exists. Let’s get you back on track.
        </p>
        <div className={styles.actions}>
          <Button to="/">Back to home</Button>
          <Button to="/contact" variant="outline">Contact us</Button>
        </div>
      </div>
    </section>
  );
}
