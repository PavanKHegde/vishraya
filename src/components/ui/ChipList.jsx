import styles from './ChipList.module.css';

export default function ChipList({ items }) {
  return (
    <ul className={styles.chips}>
      {items.map((item) => <li key={item}>{item}</li>)}
    </ul>
  );
}
