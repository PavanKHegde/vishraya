import Logo from '../common/Logo';
import styles from './IconFrame.module.css';

/** Framed showcase of the logo (default) or a large icon, with a two-part caption. */
export default function IconFrame({ icon: Icon, caption }) {
  return (
    <figure className={styles.frame} style={{ margin: 0 }}>
      {Icon ? (
        <div className={styles.icon}>
          <Icon size={110} strokeWidth={1.2} aria-hidden="true" />
        </div>
      ) : (
        <Logo className={styles.image} alt="" sizes="(min-width: 900px) 420px, 90vw" />
      )}
      <figcaption className={styles.caption}>
        {caption.map((part) => <span key={part}>{part}</span>)}
      </figcaption>
    </figure>
  );
}
