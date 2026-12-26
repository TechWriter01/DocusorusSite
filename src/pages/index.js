import {useState} from 'react';
import Link from '@docusaurus/Link';
import Layout from '@theme/Layout';
import Heading from '@theme/Heading';
import {
  AUTHOR_PROFILE,
  DOC_SAMPLES,
  POSTS,
  TOPICS,
} from '@site/src/data/siteContent';
import styles from './index.module.css';

export default function Home() {
  const [selectedTopic, setSelectedTopic] = useState('all');

  const showDocs = selectedTopic === 'all' || selectedTopic === 'doc-samples';
  const filteredPosts =
    selectedTopic === 'all'
      ? POSTS
      : selectedTopic === 'doc-samples'
        ? []
        : POSTS.filter((post) => post.topic === selectedTopic);

  const featuredPost =
    selectedTopic === 'all'
      ? filteredPosts.find((post) => post.featured)
      : filteredPosts[0];

  const recentPosts = featuredPost
    ? filteredPosts.filter((post) => post.slug !== featuredPost.slug)
    : [];

  return (
    <Layout
      title="Notes on technical writing, AI, and clarity"
      description="Notes on technical writing, AI, and making complex ideas clear.">
      <main className={styles.page}>
        <div className={`container ${styles.shell}`}>
          {/* Calm editorial header */}
          <header className={styles.hero}>
            <p className={styles.eyebrow}>
              <span className={styles.eyebrowDot} aria-hidden="true" />
              Editorial Notes · Technical Writing &amp; AI
            </p>
            <Heading as="h1" className={styles.heroTitle}>
              The Clear Mind
            </Heading>
            <p className={styles.heroTagline}>
              Notes on technical writing, AI, and making complex ideas clear.
            </p>

            <div
              className={styles.filterBar}
              role="tablist"
              aria-label="Filter content by topic">
              {TOPICS.map((topic) => {
                const isActive = selectedTopic === topic.id;
                return (
                  <button
                    key={topic.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    className={`${styles.filterPill} ${
                      isActive ? styles.filterPillActive : ''
                    }`}
                    onClick={() => setSelectedTopic(topic.id)}>
                    {topic.label}
                  </button>
                );
              })}
            </div>
          </header>

          {/* Option A two-column layout: reading stream + compact author rail */}
          <div className={styles.grid}>
            <div className={styles.mainColumn}>
              {featuredPost && (
                <section aria-labelledby="featured-heading">
                  <div className={styles.sectionLabel} id="featured-heading">
                    {selectedTopic === 'all' ? 'Featured Essay' : 'Latest'}
                  </div>
                  <Link
                    to={featuredPost.slug}
                    className={styles.featuredCard}>
                    <div className={styles.metaRow}>
                      <span className={styles.topicBadge}>
                        {featuredPost.topicLabel}
                      </span>
                      <span className={styles.metaText}>
                        {featuredPost.date} · {featuredPost.readingTime}
                      </span>
                    </div>
                    <Heading as="h2" className={styles.featuredTitle}>
                      {featuredPost.title}
                    </Heading>
                    <p className={styles.featuredExcerpt}>
                      {featuredPost.excerpt}
                    </p>
                    <span className={styles.readLink}>
                      Read article <span aria-hidden="true">→</span>
                    </span>
                  </Link>
                </section>
              )}

              {recentPosts.length > 0 && (
                <section
                  className={styles.listSection}
                  aria-labelledby="recent-heading">
                  <div className={styles.sectionHeader}>
                    <span className={styles.sectionLabel} id="recent-heading">
                      Recent Articles
                    </span>
                    <Link to="/blog" className={styles.viewAllLink}>
                      View all posts →
                    </Link>
                  </div>
                  <div className={styles.articleList}>
                    {recentPosts.map((post) => (
                      <Link
                        key={post.slug}
                        to={post.slug}
                        className={styles.articleRow}>
                        <div className={styles.metaRow}>
                          <span className={styles.topicBadge}>
                            {post.topicLabel}
                          </span>
                          <span className={styles.metaText}>
                            {post.date} · {post.readingTime}
                          </span>
                        </div>
                        <Heading as="h3" className={styles.articleTitle}>
                          {post.title}
                        </Heading>
                        <p className={styles.articleExcerpt}>{post.excerpt}</p>
                      </Link>
                    ))}
                  </div>
                </section>
              )}

              {showDocs && (
                <section
                  className={styles.listSection}
                  aria-labelledby="docs-heading">
                  <div className={styles.sectionHeader}>
                    <span className={styles.sectionLabel} id="docs-heading">
                      Curated Doc Samples
                    </span>
                    <Link to="/docs" className={styles.viewAllLink}>
                      Browse portfolio →
                    </Link>
                  </div>
                  <div className={styles.articleList}>
                    {DOC_SAMPLES.map((doc) => (
                      <Link
                        key={doc.slug}
                        to={doc.slug}
                        className={`${styles.articleRow} ${styles.docRow}`}>
                        <div className={styles.metaRow}>
                          <span
                            className={`${styles.topicBadge} ${styles.docBadge}`}>
                            {doc.category}
                          </span>
                          <span className={styles.metaText}>
                            {doc.readingTime}
                          </span>
                        </div>
                        <Heading as="h3" className={styles.articleTitle}>
                          {doc.title}
                        </Heading>
                        <p className={styles.articleExcerpt}>{doc.excerpt}</p>
                      </Link>
                    ))}
                  </div>
                </section>
              )}
            </div>

            {/* Compact right-hand rail with Author Profile & quick links */}
            <aside className={styles.rail} aria-label="Author profile and links">
              <div className={styles.profileCard}>
                <div className={styles.profileHeader}>
                  <div className={styles.avatar} aria-hidden="true">
                    {AUTHOR_PROFILE.initials}
                  </div>
                  <div>
                    <Heading as="h2" className={styles.authorName}>
                      {AUTHOR_PROFILE.name}
                    </Heading>
                    <p className={styles.authorRole}>{AUTHOR_PROFILE.role}</p>
                  </div>
                </div>
                <p className={styles.authorBio}>{AUTHOR_PROFILE.bio}</p>

                <div className={styles.focusBlock}>
                  <span className={styles.railLabel}>Focus Areas</span>
                  <div className={styles.focusTags}>
                    {AUTHOR_PROFILE.focusAreas.map((area) => (
                      <span key={area} className={styles.focusTag}>
                        {area}
                      </span>
                    ))}
                  </div>
                </div>

                <nav className={styles.profileLinks} aria-label="Profile links">
                  {AUTHOR_PROFILE.links.map((link) => (
                    <Link
                      key={link.to}
                      to={link.to}
                      className={styles.profileLink}>
                      <span>{link.label}</span>
                      <span aria-hidden="true">↗</span>
                    </Link>
                  ))}
                </nav>
              </div>

              <div className={styles.railNote}>
                <span className={styles.railLabel}>Search Tip</span>
                <p>
                  Press <kbd>⌘K</kbd> or <kbd>Ctrl+K</kbd> anywhere to jump
                  straight to an article or doc sample.
                </p>
              </div>
            </aside>
          </div>
        </div>
      </main>
    </Layout>
  );
}
