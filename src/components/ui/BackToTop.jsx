import { AnimatePresence, m } from 'framer-motion';
import { ArrowUp } from 'lucide-react';
import useScrolledPast from '../../hooks/useScrolledPast';
import styles from './BackToTop.module.css';

export default function BackToTop() {
  const visible = useScrolledPast(700);

  const scrollUp = () => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({ top: 0, behavior: reduce ? 'instant' : 'smooth' });
  };

  return (
    <AnimatePresence>
      {visible && (
        <m.button
          type="button"
          className={styles.button}
          onClick={scrollUp}
          aria-label="Back to top"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.8 }}
          transition={{ duration: 0.2 }}
        >
          <ArrowUp size={20} strokeWidth={1.75} aria-hidden="true" />
        </m.button>
      )}
    </AnimatePresence>
  );
}
