import Reveal from '../components/common/Reveal';
import Section from '../components/common/Section';
import SectionTitle from '../components/common/SectionTitle';
import styles from './ApproachSection.module.css';

const steps = [
  { title: 'Understand', text: 'We listen first — your goals, constraints, timelines and budget.' },
  { title: 'Plan', text: 'A clear proposal with scope, deliverables and transparent costs.' },
  { title: 'Deliver', text: 'Specialist teams execute with regular updates and quality checks.' },
  { title: 'Grow', text: 'Ongoing support and new opportunities as your needs evolve.' },
];

/** Home-page "How we work" timeline. */
export default function ApproachSection() {
  return (
    <Section tone="cream">
      <SectionTitle eyebrow="Our approach" title="How We Work With You" lede="A simple, consistent process across every vertical." />
      <ol className={styles.steps}>
        {steps.map((step, i) => (
          <Reveal as="li" key={step.title} className={styles.step} delay={i * 0.08}>
            <div className={styles.number} aria-hidden="true">0{i + 1}</div>
            <h3 className={styles.title}>{step.title}</h3>
            <p className={styles.text}>{step.text}</p>
          </Reveal>
        ))}
      </ol>
    </Section>
  );
}
