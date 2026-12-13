import { company, mapUrl, whatsappUrl } from '../../data/company';

/** Click-to-call phone link (plain text if no number is configured). */
export function PhoneLink({ className }) {
  const { display, number } = company.phone;
  return number ? <a className={className} href={`tel:${number}`}>{display}</a> : <span className={className}>{display}</span>;
}

export function EmailLink({ className, subject }) {
  const href = `mailto:${company.email}${subject ? `?subject=${encodeURIComponent(subject)}` : ''}`;
  return <a className={className} href={href}>{company.email}</a>;
}

export function WhatsAppLink({ className, children = 'Chat on WhatsApp' }) {
  return (
    <a className={className} href={whatsappUrl} target="_blank" rel="noopener noreferrer">
      {children}
      <span className="visually-hidden"> (opens in a new tab)</span>
    </a>
  );
}

export function MapLink({ className, children = 'View on Google Maps' }) {
  return (
    <a className={className} href={mapUrl} target="_blank" rel="noopener noreferrer">
      {children}
      <span className="visually-hidden"> (opens in a new tab)</span>
    </a>
  );
}
