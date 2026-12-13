/**
 * Company-wide details used in the top bar, footer, contact page and structured data.
 * `phone.number` is the tel: / WhatsApp target (digits only, with country code);
 * `phone.display` is what visitors see.
 */
export const company = {
  name: 'Vishraya Global Ventures',
  legalName: 'Vishraya Global Ventures LLP',
  tagline: 'Rooted in values. Driven by vision.',
  description:
    'A diversified enterprise building lasting value across business advisory, property, technology, fashion and agricultural trade.',
  email: 'info@vishraya.co.in',
  phone: { display: '+91-8197511676', number: '+918197511676' },
  address: {
    street:
      '28/A, Smart Avenu, 80 ft rd, Micheal Palya, Indiranagar (Bangalore), Indiranagar Police Station, Bangalore North',
    city: 'Bangalore - 560038, Karnataka, India',
    // Structured parts for search engines (schema.org PostalAddress).
    locality: 'Bangalore',
    region: 'Karnataka',
    postalCode: '560038',
    country: 'IN',
  },
  hours: {
    short: 'Mon – Sat, 9:30 AM – 6:30 PM IST',
    long: 'Monday – Saturday, 9:30 AM – 6:30 PM IST',
    opens: '09:30',
    closes: '18:30',
  },
  responseTime: 'Our team responds to all enquiries within one business day.',
};

export const fullAddress = `${company.address.street}, ${company.address.city}`;

export const whatsappUrl = `https://wa.me/${company.phone.number.replace(/\D/g, '')}`;

export const mapUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
  `${company.legalName}, ${fullAddress}`,
)}`;

export const promise = 'ROOTED IN VALUES. DRIVEN BY VISION.';
