import { Eye, Globe, ShieldCheck, Star } from 'lucide-react';
import usePageMeta from '../hooks/usePageMeta';
import AboutSection from '../sections/AboutSection';
import ApproachSection from '../sections/ApproachSection';
import CTASection from '../sections/CTASection';
import HeroSection from '../sections/HeroSection';
import PromiseSection from '../sections/PromiseSection';
import ServicesSection from '../sections/ServicesSection';
import VerticalsSection from '../sections/VerticalsSection';

const values = [
  { icon: ShieldCheck, title: 'Integrity', text: 'Honest advice, transparent pricing and commitments we keep — in every deal and every division.' },
  { icon: Eye, title: 'Vision', text: 'We think in decades, not quarters, helping clients make choices that hold their value.' },
  { icon: Globe, title: 'Global Reach', text: 'Indian roots with an international network of partners, buyers and markets.' },
  { icon: Star, title: 'Excellence', text: 'Premium quality across our work, from a line of code to a grain of cardamom.' },
];

export default function Home() {
  usePageMeta(
    'Vishraya Global Ventures | Rooted in Values. Driven by Vision.',
    'Vishraya Global Ventures: business advisory, real estate, technology, fashion and commercial crop trade under one trusted name.',
  );

  return (
    <>
      <HeroSection />
      <AboutSection />
      <VerticalsSection />
      <ServicesSection eyebrow="Why Vishraya" title="Built on Values That Endure" items={values} cols={4} centered />
      <ApproachSection />
      <PromiseSection />
      <CTASection
        title="Ready to build something lasting?"
        text="Tell us what you need — our team will respond within one business day."
      />
    </>
  );
}
