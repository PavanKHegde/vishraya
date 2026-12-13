import { Component } from 'react';
import { company } from '../../data/company';
import Button from './Button';
import styles from './ErrorBoundary.module.css';

/** A page chunk that fails to load usually means a new version was deployed while the tab was open. */
const isChunkError = (error) =>
  /Failed to fetch dynamically imported module|Importing a module script failed|error loading dynamically imported module/i.test(
    error?.message ?? '',
  );

/**
 * Catches rendering errors so one broken page never blanks the whole site.
 * Reset it by changing `key` (MainLayout keys it by route).
 */
export default class ErrorBoundary extends Component {
  state = { error: null };

  static getDerivedStateFromError(error) {
    return { error };
  }

  componentDidCatch(error, info) {
    // Hook point for an error-tracking service (e.g. Sentry) if one is added later.
    console.error('Page failed to render:', error, info.componentStack);
  }

  render() {
    const { error } = this.state;
    if (!error) return this.props.children;

    const outdated = isChunkError(error);
    return (
      <section className={styles.page} role="alert">
        <div className="container">
          <p className="eyebrow">{outdated ? 'Update available' : 'Something went wrong'}</p>
          <h1 className={styles.title}>
            {outdated ? 'A newer version of this site is available.' : 'This page could not be displayed.'}
          </h1>
          <p className="lede">
            Please reload the page. If the problem continues, e-mail us at{' '}
            <a className={styles.link} href={`mailto:${company.email}`}>{company.email}</a>.
          </p>
          <div className={styles.actions}>
            <Button onClick={() => window.location.reload()}>Reload page</Button>
            <Button to="/" variant="outline" onClick={() => this.setState({ error: null })}>Back to home</Button>
          </div>
        </div>
      </section>
    );
  }
}
