import Reveal from '../components/common/Reveal';
import Section from '../components/common/Section';
import ChipList from '../components/ui/ChipList';
import IconFrame from '../components/ui/IconFrame';
import Split from '../components/ui/Split';

/** Home-page introduction to the group. */
export default function AboutSection() {
  return (
    <Section>
      <Split>
        <Reveal>
          <p className="eyebrow">Welcome to Vishraya</p>
          <h1 style={{ fontSize: 'clamp(2.2rem, 1.5rem + 2.8vw, 3.6rem)' }}>
            One house. <span className="gold">Five ventures.</span> A single standard of trust.
          </h1>
          <p className="lede" style={{ marginTop: 24 }}>
            Vishraya Global Ventures brings together business advisory, real estate, technology, fashion and
            agricultural trade under one name — each run with the same discipline, transparency and long-term thinking.
          </p>
          <p className="lede">
            Whether you are building a company, buying property, digitising operations, dressing for an occasion or
            sourcing spices and coffee for global markets, you work with one partner who understands the whole picture.
          </p>
          <ChipList items={['Integrity first', 'Global outlook', 'Indian roots', 'Long-term partnerships']} />
        </Reveal>
        <Reveal delay={0.1}>
          <IconFrame caption={['Est. in India', 'Serving the world']} />
        </Reveal>
      </Split>
    </Section>
  );
}
