import { m } from 'framer-motion';
import heroJpg from '../assets/images/hero.jpg';
import hero768 from '../assets/images/hero-768.webp';
import hero1536 from '../assets/images/hero-1536.webp';
import Button from '../components/common/Button';
import styles from './HeroSection.module.css';

/** Home-page hero: the brand key visual with the two primary calls to action. */
export default function HeroSection() {
  return (
    <div className={styles.hero}>
      <picture>
        <source type="image/webp" srcSet={`${hero768} 768w, ${hero1536} 1536w`} sizes="100vw" />
        <img
          className={styles.image}
          src={heroJpg}
          width="1536"
          height="1024"
          alt="Vishraya Global Ventures. Rooted in values. Driven by vision."
          fetchPriority="high"
        />
      </picture>
      <m.div
        className={`container ${styles.actions}`}
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.2 }}
      >
        <Button to="#verticals">Explore our ventures</Button>
        <Button to="/contact" variant="outline">Partner with us</Button>
      </m.div>
    </div>
  );
}
