import { ArrowRight } from 'lucide-react';
import Button from '../components/common/Button';
import Reveal from '../components/common/Reveal';
import styles from './CTASection.module.css';

/** Closing call-to-action band. */
export default function CTASection({ title, text, to = '/contact', label = 'Start a conversation' }) {
  return (
    <section className={styles.cta}>
      <Reveal className={`container ${styles.inner}`}>
        <div>
          <h2 className={styles.title}>{title}</h2>
          <p className={styles.text}>{text}</p>
        </div>
        <Button to={to}>
          {label} <ArrowRight size={15} aria-hidden="true" />
        </Button>
      </Reveal>
    </section>
  );
}
