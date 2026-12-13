import Reveal from '../common/Reveal';
import styles from './CardGrid.module.css';

/** Responsive card grid (1 column on phones, up to `cols` on desktop) with staggered reveal. */
export default function CardGrid({ cols = 3, children }) {
  const items = Array.isArray(children) ? children : [children];
  return (
    <div className={`${styles.grid} ${styles[`cols${cols}`] ?? ''}`}>
      {items.map((child, i) => (
        <Reveal key={child.key ?? i} delay={Math.min(i, 5) * 0.06} style={{ display: 'grid' }}>
          {child}
        </Reveal>
      ))}
    </div>
  );
}
