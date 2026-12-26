import {useEffect, useMemo, useRef, useState} from 'react';
import {useHistory} from '@docusaurus/router';
import useBaseUrl from '@docusaurus/useBaseUrl';
import {DOC_SAMPLES, POSTS} from '@site/src/data/siteContent';
import styles from './SearchBar.module.css';

function SearchIcon() {
  return (
    <svg
      width="15"
      height="15"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true">
      <circle cx="11" cy="11" r="8" />
      <path d="m21 21-4.3-4.3" />
    </svg>
  );
}

export default function SearchBar() {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [activeIndex, setActiveIndex] = useState(0);
  const inputRef = useRef(null);
  const history = useHistory();
  const baseUrl = useBaseUrl('/');

  const resolveUrl = (path) => {
    const cleanBase = baseUrl.endsWith('/') ? baseUrl.slice(0, -1) : baseUrl;
    return `${cleanBase}${path}`;
  };

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    const match = (item) => {
      if (!q) return true;
      const haystack = `${item.title} ${item.excerpt} ${item.keywords || ''} ${
        item.topicLabel || item.category || ''
      }`.toLowerCase();
      return haystack.includes(q);
    };

    const posts = POSTS.filter(match).map((post) => ({
      ...post,
      kind: 'post',
      badge: post.topicLabel,
    }));
    const docs = DOC_SAMPLES.filter(match).map((doc) => ({
      ...doc,
      kind: 'doc',
      badge: doc.category,
    }));

    return {
      posts,
      docs,
      flat: [...posts, ...docs],
    };
  }, [query]);

  useEffect(() => {
    setActiveIndex(0);
  }, [query, open]);

  useEffect(() => {
    function handleKeyDown(event) {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault();
        setOpen((prev) => !prev);
      } else if (event.key === 'Escape' && open) {
        event.preventDefault();
        setOpen(false);
      }
    }

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [open]);

  useEffect(() => {
    if (open) {
      document.body.style.overflow = 'hidden';
      const timer = setTimeout(() => inputRef.current?.focus(), 20);
      return () => {
        clearTimeout(timer);
        document.body.style.overflow = '';
      };
    }
    return undefined;
  }, [open]);

  function navigateTo(slug) {
    setOpen(false);
    setQuery('');
    history.push(resolveUrl(slug));
  }

  function handleModalKeyDown(event) {
    if (results.flat.length === 0) return;

    if (event.key === 'ArrowDown') {
      event.preventDefault();
      setActiveIndex((prev) => (prev + 1) % results.flat.length);
    } else if (event.key === 'ArrowUp') {
      event.preventDefault();
      setActiveIndex(
        (prev) => (prev - 1 + results.flat.length) % results.flat.length,
      );
    } else if (event.key === 'Enter') {
      event.preventDefault();
      const target = results.flat[activeIndex];
      if (target) {
        navigateTo(target.slug);
      }
    }
  }

  return (
    <>
      <button
        type="button"
        className={styles.trigger}
        onClick={() => setOpen(true)}
        aria-label="Search posts, AI notes, and doc samples">
        <SearchIcon />
        <span className={styles.triggerLabel}>Search posts…</span>
        <kbd className={styles.shortcut}>⌘K</kbd>
      </button>

      {open && (
        <div
          className={styles.backdrop}
          role="dialog"
          aria-modal="true"
          aria-label="Search The Clear Mind"
          onClick={() => setOpen(false)}>
          <div
            className={styles.modal}
            onClick={(event) => event.stopPropagation()}
            onKeyDown={handleModalKeyDown}>
            <div className={styles.inputRow}>
              <span className={styles.inputIcon}>
                <SearchIcon />
              </span>
              <input
                ref={inputRef}
                type="search"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Search posts & doc samples…"
                className={styles.input}
                aria-label="Search query"
              />
              <button
                type="button"
                className={styles.closeBtn}
                onClick={() => setOpen(false)}
                aria-label="Close search">
                Esc
              </button>
            </div>

            <div className={styles.results}>
              {results.flat.length === 0 ? (
                <div className={styles.empty}>
                  No matches found for &ldquo;{query}&rdquo;. Try searching for{' '}
                  <strong>AI</strong>, <strong>RAG</strong>, or{' '}
                  <strong>documentation</strong>.
                </div>
              ) : (
                <>
                  {results.posts.length > 0 && (
                    <div className={styles.group}>
                      <div className={styles.groupLabel}>Blog Posts</div>
                      {results.posts.map((item, idx) => {
                        const isActive = activeIndex === idx;
                        return (
                          <button
                            key={item.slug}
                            type="button"
                            className={`${styles.resultItem} ${
                              isActive ? styles.resultItemActive : ''
                            }`}
                            onMouseEnter={() => setActiveIndex(idx)}
                            onClick={() => navigateTo(item.slug)}>
                            <div className={styles.resultTop}>
                              <span className={styles.resultTitle}>
                                {item.title}
                              </span>
                              <span className={styles.resultMeta}>
                                {item.readingTime}
                              </span>
                            </div>
                            <div className={styles.resultBottom}>
                              <span className={styles.badge}>{item.badge}</span>
                              <span className={styles.resultExcerpt}>
                                {item.excerpt}
                              </span>
                            </div>
                          </button>
                        );
                      })}
                    </div>
                  )}

                  {results.docs.length > 0 && (
                    <div className={styles.group}>
                      <div className={styles.groupLabel}>Doc Samples</div>
                      {results.docs.map((item, idx) => {
                        const flatIdx = results.posts.length + idx;
                        const isActive = activeIndex === flatIdx;
                        return (
                          <button
                            key={item.slug}
                            type="button"
                            className={`${styles.resultItem} ${
                              isActive ? styles.resultItemActive : ''
                            }`}
                            onMouseEnter={() => setActiveIndex(flatIdx)}
                            onClick={() => navigateTo(item.slug)}>
                            <div className={styles.resultTop}>
                              <span className={styles.resultTitle}>
                                {item.title}
                              </span>
                              <span className={styles.resultMeta}>
                                {item.readingTime}
                              </span>
                            </div>
                            <div className={styles.resultBottom}>
                              <span
                                className={`${styles.badge} ${styles.badgeDoc}`}>
                                {item.badge}
                              </span>
                              <span className={styles.resultExcerpt}>
                                {item.excerpt}
                              </span>
                            </div>
                          </button>
                        );
                      })}
                    </div>
                  )}
                </>
              )}
            </div>

            <div className={styles.footer}>
              <span>
                <kbd>↑</kbd> <kbd>↓</kbd> Navigate
              </span>
              <span>
                <kbd>↵</kbd> Open
              </span>
              <span>
                <kbd>Esc</kbd> Close
              </span>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
