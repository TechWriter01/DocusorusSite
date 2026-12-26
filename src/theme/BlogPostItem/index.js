import {useEffect, useState} from 'react';
import BlogPostItem from '@theme-original/BlogPostItem';
import {useBlogPost} from '@docusaurus/plugin-content-blog/client';

function ReadingProgressBar() {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    function handleScroll() {
      const scrollTop = window.scrollY;
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      if (docHeight <= 0) {
        setProgress(0);
        return;
      }
      setProgress(Math.min(100, Math.max(0, (scrollTop / docHeight) * 100)));
    }

    handleScroll();
    window.addEventListener('scroll', handleScroll, {passive: true});
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div
      className="tcm-reading-progress"
      role="progressbar"
      aria-label="Reading progress"
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={Math.round(progress)}>
      <div
        className="tcm-reading-progress__bar"
        style={{width: `${progress}%`}}
      />
    </div>
  );
}

export default function BlogPostItemWrapper(props) {
  const {isBlogPostPage} = useBlogPost();

  return (
    <>
      {isBlogPostPage && <ReadingProgressBar />}
      <BlogPostItem {...props} />
    </>
  );
}
