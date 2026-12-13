import { Clock, Mail, MapPin, Phone } from 'lucide-react';
import { EmailLink, MapLink, PhoneLink, WhatsAppLink } from '../components/common/ContactLinks';
import Reveal from '../components/common/Reveal';
import Section from '../components/common/Section';
import ContactForm from '../components/ui/ContactForm';
import Split from '../components/ui/Split';
import { company } from '../data/company';
import styles from './ContactSection.module.css';

const details = [
  {
    icon: MapPin,
    title: 'Head Office',
    content: (
      <>
        <address className={styles.address}>
          {company.legalName}
          <br />
          {company.address.street},
          <br />
          {company.address.city}
        </address>
        <MapLink className={styles.action} />
      </>
    ),
  },
  {
    icon: Phone,
    title: 'Phone / WhatsApp',
    content: (
      <>
        <PhoneLink />
        <WhatsAppLink className={styles.action} />
      </>
    ),
  },
  { icon: Mail, title: 'Email', content: <EmailLink /> },
  { icon: Clock, title: 'Business Hours', content: company.hours.long },
];

/** Contact details alongside the enquiry form. */
export default function ContactSection() {
  return (
    <Section>
      <Split alignStart>
        <Reveal>
          <p className="eyebrow">Reach us</p>
          <h2>Get in touch</h2>
          <p className="lede" style={{ marginTop: 16 }}>{company.responseTime}</p>
          <ul className={styles.info}>
            {details.map(({ icon: Icon, title, content }) => (
              <li key={title} className={styles.item}>
                <span className={styles.icon}><Icon size={22} strokeWidth={1.5} aria-hidden="true" /></span>
                <div>
                  <h3 className={styles.title}>{title}</h3>
                  <div className={styles.text}>{content}</div>
                </div>
              </li>
            ))}
          </ul>
        </Reveal>
        <Reveal delay={0.1}>
          <ContactForm id="enquiry" />
        </Reveal>
      </Split>
    </Section>
  );
}
