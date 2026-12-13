import { Link } from 'react-router-dom';
import { company, fullAddress } from '../../data/company';
import { footerNav, legalNav } from '../../data/navigation';
import { EmailLink, PhoneLink } from './ContactLinks';
import Logo from './Logo';
import styles from './Footer.module.css';

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className="container">
        <div className={styles.grid}>
          <div className={styles.about}>
            <Logo className={styles.logo} sizes="190px" />
            <div className={styles.tag}>{company.tagline}</div>
            <p>{company.description}</p>
          </div>

          {footerNav.map((column) => (
            <nav key={column.title} aria-label={column.title}>
              <h2 className={styles.heading}>{column.title}</h2>
              <ul className={styles.list}>
                {column.links.map((link) => (
                  <li key={link.label}>
                    <Link to={link.path}>{link.label}</Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}

          <div>
            <h2 className={styles.heading}>Get in touch</h2>
            <ul className={styles.list}>
              <li>{fullAddress}</li>
              <li><PhoneLink /></li>
              <li><EmailLink /></li>
              <li>{company.hours.short}</li>
            </ul>
          </div>
        </div>

        <div className={styles.bottom}>
          <span>© {new Date().getFullYear()} {company.legalName}. All rights reserved.</span>
          <nav aria-label="Legal">
            <ul className={styles.legal}>
              {legalNav.map((link) => (
                <li key={link.path}>
                  <Link to={link.path}>{link.label}</Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </div>
    </footer>
  );
}
