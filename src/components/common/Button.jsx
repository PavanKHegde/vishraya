import { Link } from 'react-router-dom';
import styles from './Button.module.css';

/**
 * Brand button. Internal paths ("/…" or "#…") render a router Link,
 * other hrefs a plain anchor, and no href a <button>.
 */
export default function Button({ to, variant = 'gold', size, block, className = '', children, ...rest }) {
  const classes = [styles.btn, styles[variant], size && styles[size], block && styles.block, className]
    .filter(Boolean)
    .join(' ');

  if (to && (to.startsWith('/') || to.startsWith('#'))) {
    return <Link to={to} className={classes} {...rest}>{children}</Link>;
  }
  if (to) {
    return <a href={to} className={classes} {...rest}>{children}</a>;
  }
  return <button type="button" className={classes} {...rest}>{children}</button>;
}
