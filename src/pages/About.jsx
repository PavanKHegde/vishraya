import { Crown, Eye, Globe, Handshake, Leaf, ShieldCheck, Sparkles, Star } from 'lucide-react';
import Reveal from '../components/common/Reveal';
import Section from '../components/common/Section';
import CardGrid from '../components/ui/CardGrid';
import FeatureList from '../components/ui/FeatureList';
import IconFrame from '../components/ui/IconFrame';
import ServiceCard from '../components/ui/ServiceCard';
import Split from '../components/ui/Split';
import usePageMeta from '../hooks/usePageMeta';
import CTASection from '../sections/CTASection';
import PageHero from '../sections/PageHero';
import PromiseSection from '../sections/PromiseSection';
import ServicesSection from '../sections/ServicesSection';

const purpose = [
  {
    icon: Eye,
    eyebrow: 'Our vision',
    title: 'To be a trusted global house of ventures',
    text: 'Recognised for integrity and quality, creating lasting value for clients, partners, farmers, artisans and communities.',
  },
  {
    icon: Crown,
    eyebrow: 'Our mission',
    title: 'To deliver premium, honest service in every vertical',
    text: 'Combining specialist expertise with personal attention, fair dealing and a long-term commitment to every relationship we build.',
  },
];

const coreValues = [
  { icon: ShieldCheck, title: 'Integrity', text: 'We say what we mean and do what we say. Transparency is non-negotiable.' },
  { icon: Handshake, title: 'Partnership', text: 'We succeed only when our clients and partners succeed with us.' },
  { icon: Star, title: 'Quality', text: 'Premium standards in product, service and conduct.' },
  { icon: Leaf, title: 'Responsibility', text: 'Fair trade with farmers and artisans, and respect for the environment.' },
  { icon: Globe, title: 'Global mindset', text: 'Local insight paired with international standards and reach.' },
  { icon: Sparkles, title: 'Innovation', text: 'Modern tools and fresh thinking applied to time-tested businesses.' },
];

const advantages = [
  'A single point of contact across services',
  'Specialist teams for each vertical',
  'Transparent pricing and clear agreements',
  'Strong domestic and international network',
  'Ethical sourcing and fair partnerships',
  'Long-term after-service support',
];

export default function About() {
  usePageMeta(
    'About Us | Vishraya Global Ventures',
    'A diversified enterprise connecting Indian enterprise, craftsmanship and produce with opportunities across the world.',
  );

  return (
    <>
      <PageHero
        crumbs={[{ label: 'Home', path: '/' }, { label: 'About us' }]}
        eyebrow="About Vishraya"
        title={<>A legacy of trust, <span className="gold">a future of growth.</span></>}
        lede="Vishraya Global Ventures is a diversified enterprise that connects Indian enterprise, craftsmanship and produce with opportunities across the world."
      />

      <Section tone="navy">
        <Split variant="mirror">
          <Reveal>
            <IconFrame caption={['The eagle', 'Vision · Strength · Reach']} />
          </Reveal>
          <Reveal delay={0.1}>
            <p className="eyebrow">Our story</p>
            <h2>Where values meet <span className="gold">vision</span></h2>
            <p className="lede" style={{ marginTop: 22 }}>
              Our name carries a simple idea: a foundation of trust from which ambitious things can rise. The eagle in our
              emblem stands for clear sight and wide reach; the globe beneath it, for the markets we serve.
            </p>
            <p className="lede">
              We began with a belief that good business is built on relationships — and that the same principles of
              honesty, quality and accountability work whether you are advising a start-up, selling a home, writing
              software, weaving silk or exporting coffee.
            </p>
            <p className="lede">
              Today our five verticals share people, networks and know-how, so every client benefits from the strength
              of the whole group.
            </p>
          </Reveal>
        </Split>
      </Section>

      <Section aria-label="Vision and mission">
        <CardGrid cols={2}>
          {purpose.map((item) => <ServiceCard key={item.title} {...item} />)}
        </CardGrid>
      </Section>

      <ServicesSection id="values" tone="navy" eyebrow="Core values" title="What We Stand For" items={coreValues} />

      <Section tone="cream">
        <Split variant="even">
          <Reveal>
            <p className="eyebrow">The Vishraya advantage</p>
            <h2>One partner, many capabilities</h2>
            <p className="lede" style={{ marginTop: 22 }}>
              Because our divisions work side by side, we can bring a complete solution: advisory to structure a venture,
              technology to run it, property to house it and trade networks to take it to market.
            </p>
          </Reveal>
          <Reveal delay={0.1}>
            <FeatureList items={advantages} />
          </Reveal>
        </Split>
      </Section>

      <PromiseSection />
      <CTASection title="Let’s grow together." text="Discover how Vishraya can support your next venture." />
    </>
  );
}
