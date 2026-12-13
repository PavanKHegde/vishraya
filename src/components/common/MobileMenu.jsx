import { useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import { NavLink } from 'react-router-dom';
import { AnimatePresence, m } from 'framer-motion';
import { ChevronRight, X } from 'lucide-react';
import { mainNav } from '../../data/navigation';
import Button from './Button';
import Logo from './Logo';
import { EmailLink, PhoneLink } from './ContactLinks';
import styles from './MobileMenu.module.css';

/**
 * Full-screen navigation overlay for phones and tablets.
 * Rendered into <body> through a portal: the sticky header uses backdrop-filter,
 * which would otherwise trap this position:fixed overlay inside the header's 72px box.
 */
export default function MobileMenu({ open, onClose }) {
  const closeRef = useRef(null);
  const dialogRef = useRef(null);

  useEffect(() => {
    if (!open) return undefined;

    closeRef.current?.focus();
    const { overflow } = document.body.style;
    document.body.style.overflow = 'hidden';

    const onKey = (e) => {
      if (e.key === 'Escape') {
        onClose();
        return;
      }
      // Keep Tab / Shift+Tab focus inside the open menu (it is a modal dialog).
      if (e.key !== 'Tab' || !dialogRef.current) return;
      const focusable = dialogRef.current.querySelectorAll('a[href], button:not([disabled])');
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };
    const desktop = window.matchMedia('(min-width: 1100px)');
    const onResize = (e) => e.matches && onClose();
    window.addEventListener('keydown', onKey);
    desktop.addEventListener('change', onResize);

    return () => {
      document.body.style.overflow = overflow;
      window.removeEventListener('keydown', onKey);
      desktop.removeEventListener('change', onResize);
    };
  }, [open, onClose]);

  return createPortal(
    <AnimatePresence>
      {open && (
        <m.div
          ref={dialogRef}
          id="mobile-menu"
          className={styles.overlay}
          role="dialog"
          aria-modal="true"
          aria-label="Site menu"
          initial={{ opacity: 0, y: -12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -12 }}
          transition={{ duration: 0.25, ease: [0.22, 0.61, 0.36, 1] }}
        >
          <div className={`container ${styles.head}`}>
            <Logo className={styles.logo} sizes="110px" alt="" />
            <button ref={closeRef} type="button" className={styles.close} aria-label="Close menu" onClick={onClose}>
              <X size={22} strokeWidth={1.75} aria-hidden="true" />
            </button>
          </div>

          <nav className="container" aria-label="Mobile">
            <ul className={styles.list}>
              {mainNav.map(({ label, path }) => (
                <li key={path}>
                  <NavLink
                    to={path}
                    end={path === '/'}
                    onClick={onClose}
                    className={({ isActive }) => `${styles.link} ${isActive ? styles.active : ''}`}
                  >
                    {label}
                    <ChevronRight size={18} aria-hidden="true" />
                  </NavLink>
                </li>
              ))}
            </ul>
          </nav>

          <div className={`container ${styles.footer}`}>
            <Button to="/contact" block onClick={onClose}>Enquire now</Button>
            <div className={styles.contact}>
              <PhoneLink />
              <EmailLink />
            </div>
          </div>
        </m.div>
      )}
    </AnimatePresence>,
    document.body,
  );
}
