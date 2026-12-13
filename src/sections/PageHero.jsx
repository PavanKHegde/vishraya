import { Fragment } from 'react';
import { Link } from 'react-router-dom';
import { m } from 'framer-motion';
import Logo from '../components/common/Logo';
import Split from '../components/ui/Split';
import styles from './PageHero.module.css';

/**
 * Inner-page hero: breadcrumb, eyebrow, H1, lede, optional actions and the emblem.
 * `crumbs` is a list of { label, path? }; the last item is the current page.
 */
export default function PageHero({ crumbs, eyebrow, title, lede, actions }) {
  return (
    <section className={styles.hero}>
      <div className="container">
        <Split>
          <m.div initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <nav aria-label="Breadcrumb">
              <ol className={styles.crumbs}>
                {crumbs.map((crumb, i) => (
                  <li key={crumb.label}>
                    {i === crumbs.length - 1 ? (
                      <span className={styles.current} aria-current="page">{crumb.label}</span>
                    ) : crumb.path ? (
                      <Link to={crumb.path}>{crumb.label}</Link>
                    ) : (
                      <Fragment>{crumb.label}</Fragment>
                    )}
                  </li>
                ))}
              </ol>
            </nav>
            <p className="eyebrow">{eyebrow}</p>
            <h1>{title}</h1>
            <p className={`lede ${styles.lede}`}>{lede}</p>
            {actions && <div className={styles.actions}>{actions}</div>}
          </m.div>
          <m.div initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.8, delay: 0.1 }}>
            <Logo className={styles.logo} alt="" sizes="430px" eager />
          </m.div>
        </Split>
      </div>
    </section>
  );
}
