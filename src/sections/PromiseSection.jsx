import Reveal from '../components/common/Reveal';
import { promise } from '../data/company';
import styles from './PromiseSection.module.css';

/** The brand promise band shown on every page. */
export default function PromiseSection() {
  return (
    <section className={styles.promise}>
      <Reveal className="container">
        <p className="eyebrow">Our promise</p>
        <h2 className={`gold ${styles.title}`}>{promise}</h2>
      </Reveal>
    </section>
  );
}
