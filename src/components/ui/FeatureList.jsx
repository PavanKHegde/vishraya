import styles from './FeatureList.module.css';

/** Two-column list of benefits with gold diamond markers. */
export default function FeatureList({ items }) {
  return (
    <ul className={styles.list}>
      {items.map((item) => <li key={item}>{item}</li>)}
    </ul>
  );
}
