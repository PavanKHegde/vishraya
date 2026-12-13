import styles from './ProcessList.module.css';

/** Numbered process steps (01–04). */
export default function ProcessList({ steps }) {
  return (
    <ol className={styles.list}>
      {steps.map((step, i) => (
        <li key={step.title} className={styles.item}>
          <span className={styles.number} aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>
          <div>
            <h3 className={styles.title}>{step.title}</h3>
            <p className={styles.text}>{step.text}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}
