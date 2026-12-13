import { EmailLink } from '../components/common/ContactLinks';
import Section from '../components/common/Section';
import SectionTitle from '../components/common/SectionTitle';
import CardGrid from '../components/ui/CardGrid';
import ServiceCard from '../components/ui/ServiceCard';
import { verticals } from '../data/services';
import usePageMeta from '../hooks/usePageMeta';
import ContactSection from '../sections/ContactSection';
import CTASection from '../sections/CTASection';
import PageHero from '../sections/PageHero';
import PromiseSection from '../sections/PromiseSection';

export default function Contact() {
  usePageMeta(
    'Contact | Vishraya Global Ventures',
    'Get in touch with Vishraya Global Ventures for advisory, property, technology, fashion or crop trade enquiries.',
  );

  return (
    <>
      <PageHero
        crumbs={[{ label: 'Home', path: '/' }, { label: 'Contact' }]}
        eyebrow="Contact us"
        title={<>Let’s start a <span className="gold">conversation.</span></>}
        lede="Whether it’s advisory, property, technology, fashion or trade — tell us what you need and the right team will get back to you."
      />

      <ContactSection />

      <Section tone="navy">
        <SectionTitle eyebrow="Direct desks" title="Speak to the Right Team" />
        <CardGrid cols={5}>
          {verticals.map(({ id, icon, desk }) => (
            <ServiceCard key={id} icon={icon} title={desk.title} text={desk.text}>
              <EmailLink subject={`${desk.title} enquiry`} />
            </ServiceCard>
          ))}
        </CardGrid>
      </Section>

      <PromiseSection />
      <CTASection
        title="Ready to build something lasting?"
        text="Tell us what you need — our team will respond within one business day."
        to="#enquiry"
        label="Send an enquiry"
      />
    </>
  );
}
