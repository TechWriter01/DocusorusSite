import Link from '@docusaurus/Link';
import Layout from '@theme/Layout';
import Heading from '@theme/Heading';
import styles from './index.module.css';

const topics = [
  {
    number: '01',
    title: 'Technical Writing',
    description:
      'Documentation, developer experience, and the craft of making complex ideas clear.',
    to: '/blog/tags/technical-writing',
    label: 'Explore Technical Writing',
    visual: styles.writingVisual,
    detail: 'Clarity is a feature.',
  },
  {
    number: '02',
    title: 'AI',
    description:
      'Practical notes on AI, the tools taking shape around it, and how we work with them.',
    to: '/blog/tags/ai',
    label: 'Explore AI',
    visual: styles.aiVisual,
    detail: 'Curiosity, with a human in the loop.',
  },
];

function TopicCard({number, title, description, to, label, visual, detail}) {
  return (
    <Link
      className={styles.topicCard}
      to={to}
      aria-label={`${title} — ${label}`}>
      <div className={`${styles.topicVisual} ${visual}`} aria-hidden="true">
        <span className={styles.topicNumber}>{number}</span>
        <span className={styles.visualDetail}>{detail}</span>
        <span className={styles.visualMark}>{number === '01' ? 'Aa' : '✳'}</span>
      </div>
      <div className={styles.topicContent}>
        <div>
          <Heading as="h3" className={styles.topicTitle}>
            {title}
          </Heading>
          <p className={styles.topicDescription}>{description}</p>
        </div>
        <span className={styles.topicLink}>
          {label} <span aria-hidden="true">↗</span>
        </span>
      </div>
    </Link>
  );
}

export default function Home() {
  return (
    <Layout
      title="Writing & AI"
      description="Notes on technical writing, artificial intelligence, and making complex ideas clear.">
      <main className={styles.home}>
        <section className={styles.intro}>
          <div className="container">
            <div className={styles.introGrid}>
              <div className={styles.introCopy}>
                <p className={styles.eyebrow}>
                  <span className={styles.eyebrowDot} />
                  NOTES ON WRITING & TECHNOLOGY
                </p>
                <Heading as="h1" className={styles.title}>
                  Making complex things
                  <br />
                  <span>easier to understand.</span>
                </Heading>
                <p className={styles.lede}>
                  I&apos;m Vikas. This is a place for ideas on technical
                  writing, AI, and the details that make technology feel a
                  little more human.
                </p>
                <Link className={styles.primaryLink} to="/blog">
                  Read the latest <span aria-hidden="true">↗</span>
                </Link>
              </div>
              <aside className={styles.sideNote}>
                <span className={styles.sideNoteLabel}>A small practice</span>
                <p>
                  Pay attention.
                  <br />
                  Ask better questions.
                  <br />
                  Make the useful clear.
                </p>
                <span className={styles.sideNoteMark} aria-hidden="true">
                  V.
                </span>
              </aside>
            </div>
          </div>
        </section>

        <section className={styles.topics} aria-labelledby="topics-heading">
          <div className="container">
            <div className={styles.sectionHeading}>
              <div>
                <p className={styles.eyebrow}>THE SUBJECTS</p>
                <Heading as="h2" id="topics-heading">
                  Two threads, one curiosity.
                </Heading>
              </div>
              <Link className={styles.allPostsLink} to="/blog">
                All Posts <span aria-hidden="true">↗</span>
              </Link>
            </div>
            <div className={styles.topicGrid}>
              {topics.map((topic) => (
                <TopicCard key={topic.number} {...topic} />
              ))}
            </div>
          </div>
        </section>
        <div className={styles.bottomRule} aria-hidden="true" />
      </main>
    </Layout>
  );
}
