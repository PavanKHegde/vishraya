import logoPng from '../../assets/images/logo.png';
import logoPng400 from '../../assets/images/logo-400.png';
import logoWebp400 from '../../assets/images/logo-400.webp';
import logoWebp800 from '../../assets/images/logo-800.webp';

/** The Vishraya eagle emblem, served as WebP with a PNG fallback. */
export default function Logo({ className, alt = 'Vishraya Global Ventures', sizes = '200px', eager = false }) {
  return (
    <picture>
      <source type="image/webp" srcSet={`${logoWebp400} 400w, ${logoWebp800} 800w`} sizes={sizes} />
      <img
        className={className}
        src={logoPng400}
        srcSet={`${logoPng400} 400w, ${logoPng} 800w`}
        sizes={sizes}
        width="800"
        height="476"
        alt={alt}
        loading={eager ? 'eager' : 'lazy'}
        decoding="async"
      />
    </picture>
  );
}
