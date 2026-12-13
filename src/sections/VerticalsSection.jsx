import Section from '../components/common/Section';
import SectionTitle from '../components/common/SectionTitle';
import CardGrid from '../components/ui/CardGrid';
import VerticalCard from '../components/ui/VerticalCard';
import { verticals } from '../data/services';

/** Home-page overview of the five business verticals. */
export default function VerticalsSection() {
  return (
    <Section id="verticals" tone="navy">
      <SectionTitle
        eyebrow="What we do"
        title="Our Business Verticals"
        lede="Five focused divisions, each with its own specialist team — connected by shared values and a shared network."
      />
      <CardGrid cols={5}>
        {verticals.map((v) => <VerticalCard key={v.id} vertical={v} />)}
      </CardGrid>
    </Section>
  );
}
