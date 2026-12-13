import styles from './PageLoader.module.css';

/** Placeholder shown while a page's code chunk loads. Keeps the footer from jumping up. */
export default function PageLoader() {
  return (
    <div className={styles.loader} role="status" aria-live="polite">
      <span className={styles.spinner} aria-hidden="true" />
      <span className="visually-hidden">Loading page…</span>
    </div>
  );
}
