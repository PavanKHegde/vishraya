import { Suspense } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { m } from 'framer-motion';
import ErrorBoundary from '../components/common/ErrorBoundary';
import Footer from '../components/common/Footer';
import Navbar from '../components/common/Navbar';
import PageLoader from '../components/common/PageLoader';
import ScrollManager from '../components/common/ScrollManager';
import TopBar from '../components/common/TopBar';
import BackToTop from '../components/ui/BackToTop';

/** Shared shell for every page: top bar, sticky navbar, content, footer. */
export default function MainLayout() {
  const { pathname } = useLocation();

  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <ScrollManager />
      <TopBar />
      <Navbar />
      <m.main
        id="main"
        key={pathname}
        tabIndex={-1}
        style={{ outline: 'none' }}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.35 }}
      >
        <ErrorBoundary key={pathname}>
          <Suspense fallback={<PageLoader />}>
            <Outlet />
          </Suspense>
        </ErrorBoundary>
      </m.main>
      <Footer />
      <BackToTop />
    </>
  );
}
