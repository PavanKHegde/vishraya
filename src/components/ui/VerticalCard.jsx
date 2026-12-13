import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import iconStyles from './ServiceCard.module.css';
import styles from './VerticalCard.module.css';

/** Home-page card linking to one business vertical. */
export default function VerticalCard({ vertical }) {
  const { icon: Icon, number, title, highlights, path } = vertical;
  return (
    <Link to={path} className={styles.card}>
      <Icon className={iconStyles.icon} size={30} strokeWidth={1.5} aria-hidden="true" />
      <div className={styles.number}>{number}</div>
      <h3 className={styles.title}>{title}</h3>
      <ul className={styles.list}>
        {highlights.map((item) => <li key={item}>{item}</li>)}
      </ul>
      <span className={styles.more}>
        Explore <ArrowRight size={14} aria-hidden="true" />
      </span>
    </Link>
  );
}
