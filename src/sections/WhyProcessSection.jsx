import Reveal from '../components/common/Reveal';
import Section from '../components/common/Section';
import FeatureList from '../components/ui/FeatureList';
import ProcessList from '../components/ui/ProcessList';
import Split from '../components/ui/Split';

/** "Why choose us" + "Our process" pair shown on every vertical page. */
export default function WhyProcessSection({ why, process }) {
  return (
    <Section tone="cream">
      <Split alignStart variant="even">
        <Reveal>
          <p className="eyebrow">Why choose us</p>
          <h2>The Vishraya difference</h2>
          <FeatureList items={why} />
        </Reveal>
        <Reveal delay={0.1}>
          <p className="eyebrow">Our process</p>
          <h2>From first call to results</h2>
          <ProcessList steps={process} />
        </Reveal>
      </Split>
    </Section>
  );
}
