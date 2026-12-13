import styles from './ServiceCard.module.css';

/** Icon card used for services, values and contact desks. */
export default function ServiceCard({ icon: Icon, eyebrow, title, text, centered = false, headingLevel: Heading = 'h3', children }) {
  return (
    <article className={`${styles.card} ${centered ? styles.centered : ''}`}>
      {Icon && <Icon className={styles.icon} size={30} strokeWidth={1.5} aria-hidden="true" />}
      {eyebrow && <p className={`eyebrow ${styles.eyebrow}`}>{eyebrow}</p>}
      <Heading className={styles.title}>{title}</Heading>
      {text && <p className={styles.text}>{text}</p>}
      {children && <div className={styles.extra}>{children}</div>}
    </article>
  );
}
