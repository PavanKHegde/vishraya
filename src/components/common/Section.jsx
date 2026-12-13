import styles from './Section.module.css';

/** Page section with consistent vertical rhythm and a tone: default | navy | cream. */
export default function Section({ id, tone = 'default', className = '', children, ...rest }) {
  return (
    <section id={id} className={[styles.section, styles[tone], className].filter(Boolean).join(' ')} {...rest}>
      <div className="container">{children}</div>
    </section>
  );
}
