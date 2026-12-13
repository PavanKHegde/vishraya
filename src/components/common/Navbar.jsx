import { useRef, useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { Menu } from 'lucide-react';
import { mainNav } from '../../data/navigation';
import useScrolledPast from '../../hooks/useScrolledPast';
import Button from './Button';
import Logo from './Logo';
import MobileMenu from './MobileMenu';
import styles from './Navbar.module.css';

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const burgerRef = useRef(null);
  const scrolled = useScrolledPast(40);

  const closeMenu = () => {
    setMenuOpen(false);
    burgerRef.current?.focus();
  };

  return (
    <header className={`${styles.header} ${scrolled ? styles.scrolled : ''}`}>
      <div className={`container ${styles.nav}`}>
        <Link to="/" className={styles.brand} aria-label="Vishraya Global Ventures home">
          <Logo className={styles.logo} sizes="110px" eager />
        </Link>

        <nav aria-label="Main">
          <ul className={styles.menu}>
            {mainNav.map(({ label, path }) => (
              <li key={path}>
                <NavLink
                  to={path}
                  end={path === '/'}
                  className={({ isActive }) => `${styles.link} ${isActive ? styles.active : ''}`}
                >
                  {label}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>

        <Button to="/contact" size="small" className={styles.cta}>Enquire now</Button>

        <button
          ref={burgerRef}
          type="button"
          className={styles.burger}
          aria-label="Open menu"
          aria-expanded={menuOpen}
          aria-controls="mobile-menu"
          onClick={() => setMenuOpen(true)}
        >
          <Menu size={22} strokeWidth={1.75} aria-hidden="true" />
        </button>
      </div>

      <MobileMenu open={menuOpen} onClose={closeMenu} />
    </header>
  );
}
