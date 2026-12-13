import { lazy } from 'react';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { LazyMotion, MotionConfig, domAnimation } from 'framer-motion';
import { legalPages } from './data/legal';
import { legacyRedirects } from './data/navigation';
import { verticals } from './data/services';
import MainLayout from './layouts/MainLayout';

// Each page is its own chunk, so visitors only download the page they open.
const Home = lazy(() => import('./pages/Home'));
const About = lazy(() => import('./pages/About'));
const Contact = lazy(() => import('./pages/Contact'));
const VerticalPage = lazy(() => import('./pages/VerticalPage'));
const LegalPage = lazy(() => import('./pages/LegalPage'));
const NotFound = lazy(() => import('./pages/NotFound'));

export default function App() {
  return (
    <LazyMotion features={domAnimation} strict>
      <MotionConfig reducedMotion="user">
        <BrowserRouter>
          <Routes>
            <Route element={<MainLayout />}>
              <Route index element={<Home />} />
              <Route path="about" element={<About />} />
              {verticals.map((v) => (
                <Route key={v.id} path={v.path} element={<VerticalPage vertical={v} />} />
              ))}
              <Route path="contact" element={<Contact />} />
              {Object.values(legalPages).map((page) => (
                <Route key={page.path} path={page.path} element={<LegalPage page={page} />} />
              ))}
              {legacyRedirects.map(({ from, to }) => (
                <Route key={from} path={from} element={<Navigate to={to} replace />} />
              ))}
              <Route path="*" element={<NotFound />} />
            </Route>
          </Routes>
        </BrowserRouter>
      </MotionConfig>
    </LazyMotion>
  );
}
