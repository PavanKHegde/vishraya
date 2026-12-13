import Reveal from '../components/common/Reveal';
import Section from '../components/common/Section';
import ChipList from '../components/ui/ChipList';
import IconFrame from '../components/ui/IconFrame';
import Split from '../components/ui/Split';

/** "Overview" block on a vertical page: copy + chips beside the framed icon. */
export default function VerticalOverview({ icon, overview }) {
  const { title, paragraphs, chips, caption } = overview;
  return (
    <Section>
      <Split>
        <Reveal>
          <p className="eyebrow">Overview</p>
          <h2>
            {title.lead} <span className="gold">{title.accent}</span>
          </h2>
          {paragraphs.map((text, i) => (
            <p key={text} className="lede" style={i === 0 ? { marginTop: 22 } : undefined}>{text}</p>
          ))}
          <ChipList items={chips} />
        </Reveal>
        <Reveal delay={0.1}>
          <IconFrame icon={icon} caption={caption} />
        </Reveal>
      </Split>
    </Section>
  );
}
