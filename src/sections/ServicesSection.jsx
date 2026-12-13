import Section from '../components/common/Section';
import SectionTitle from '../components/common/SectionTitle';
import CardGrid from '../components/ui/CardGrid';
import ServiceCard from '../components/ui/ServiceCard';

/** Titled grid of icon cards — services, values or desks. */
export default function ServicesSection({ id, tone, eyebrow, title, lede, items, cols = 3, centered = false }) {
  return (
    <Section id={id} tone={tone}>
      <SectionTitle eyebrow={eyebrow} title={title} lede={lede} />
      <CardGrid cols={cols}>
        {items.map((item) => (
          <ServiceCard key={item.title} centered={centered} {...item} />
        ))}
      </CardGrid>
    </Section>
  );
}
