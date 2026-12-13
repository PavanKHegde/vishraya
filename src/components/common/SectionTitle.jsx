import Reveal from './Reveal';
import styles from './SectionTitle.module.css';

/** Eyebrow + heading (+ optional lede). Centred titles get the gold rule. */
export default function SectionTitle({ eyebrow, title, lede, center = true, as: Heading = 'h2', flush = false }) {
  return (
    <Reveal className={[styles.title, center && styles.center, flush && styles.flush].filter(Boolean).join(' ')}>
      {eyebrow && <p className="eyebrow">{eyebrow}</p>}
      <Heading>{title}</Heading>
      {lede && <p className={`lede ${styles.lede}`}>{lede}</p>}
      {center && <div className={styles.rule} aria-hidden="true" />}
    </Reveal>
  );
}
