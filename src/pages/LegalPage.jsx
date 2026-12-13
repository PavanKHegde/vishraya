import Section from '../components/common/Section';
import usePageMeta from '../hooks/usePageMeta';
import PageHero from '../sections/PageHero';
import styles from './LegalPage.module.css';

/** Shared template for the Privacy Policy and Terms of Use (content in data/legal.js). */
export default function LegalPage({ page }) {
  const { title, meta, updated, intro, sections } = page;
  usePageMeta(meta.title, meta.description);

  return (
    <>
      <PageHero
        crumbs={[{ label: 'Home', path: '/' }, { label: title }]}
        eyebrow="Legal"
        title={title}
        lede={`Last updated: ${updated}`}
      />
      <Section>
        <article className={styles.body}>
          <p className={styles.intro}>{intro}</p>
          {sections.map(({ heading, paragraphs = [], list }) => (
            <section key={heading} className={styles.block}>
              <h2 className={styles.heading}>{heading}</h2>
              {paragraphs.map((text) => <p key={text}>{text}</p>)}
              {list && (
                <ul className={styles.list}>
                  {list.map((item) => <li key={item}>{item}</li>)}
                </ul>
              )}
            </section>
          ))}
        </article>
      </Section>
    </>
  );
}
