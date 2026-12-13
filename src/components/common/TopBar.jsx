import { Fragment } from 'react';
import { verticals } from '../../data/services';
import { EmailLink, PhoneLink } from './ContactLinks';
import styles from './TopBar.module.css';

const tags = verticals.map((v) => v.labels.nav);

export default function TopBar() {
  return (
    <div className={styles.bar}>
      <div className={`container ${styles.inner}`}>
        <span className={styles.tags}>
          {tags.map((tag, i) => (
            <Fragment key={tag}>
              {i > 0 && <span className={styles.sep} aria-hidden="true">·</span>}
              {tag}
            </Fragment>
          ))}
        </span>
        <span className={styles.contact}>
          <PhoneLink />
          <span className={styles.sep} aria-hidden="true">|</span>
          <EmailLink />
        </span>
      </div>
    </div>
  );
}
