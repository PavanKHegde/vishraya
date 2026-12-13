import styles from './Split.module.css';

/** Two-column layout that stacks on smaller screens. */
export default function Split({ alignStart = false, variant, children }) {
  return (
    <div className={[styles.split, alignStart && styles.start, variant && styles[variant]].filter(Boolean).join(' ')}>
      {children}
    </div>
  );
}
