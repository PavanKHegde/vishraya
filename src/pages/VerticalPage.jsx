import Button from '../components/common/Button';
import usePageMeta from '../hooks/usePageMeta';
import CTASection from '../sections/CTASection';
import PageHero from '../sections/PageHero';
import PromiseSection from '../sections/PromiseSection';
import ServicesSection from '../sections/ServicesSection';
import VerticalOverview from '../sections/VerticalOverview';
import WhyProcessSection from '../sections/WhyProcessSection';

/** Shared template for the five business-vertical pages. */
export default function VerticalPage({ vertical }) {
  const { meta, hero, labels, number, icon, overview, servicesTitle, services, why, process, cta } = vertical;
  usePageMeta(meta.title, meta.description);

  return (
    <>
      <PageHero
        crumbs={[{ label: 'Home', path: '/' }, { label: 'Services', path: '/#verticals' }, { label: labels.crumb }]}
        eyebrow={`Vertical ${number}`}
        title={<>{hero.title.lead} <span className="gold">{hero.title.accent}</span></>}
        lede={hero.lede}
        actions={
          <>
            <Button to="/contact">Book a consultation</Button>
            <Button to="#services" variant="outline">View services</Button>
          </>
        }
      />
      <VerticalOverview icon={icon} overview={overview} />
      <ServicesSection id="services" tone="navy" eyebrow="What we offer" title={servicesTitle} items={services} />
      <WhyProcessSection why={why} process={process} />
      <PromiseSection />
      <CTASection title={cta.title} text={cta.text} />
    </>
  );
}
