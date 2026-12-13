import { m } from 'framer-motion';

/** Subtle fade-up when an element first scrolls into view. */
export default function Reveal({ as = 'div', delay = 0, className, children, ...rest }) {
  const Component = m[as];
  return (
    <Component
      className={className}
      initial={{ opacity: 0, y: 22 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '0px 0px -60px 0px' }}
      transition={{ duration: 0.6, delay, ease: [0.22, 0.61, 0.36, 1] }}
      {...rest}
    >
      {children}
    </Component>
  );
}
