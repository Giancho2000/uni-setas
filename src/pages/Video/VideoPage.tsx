import { SectionTitle } from '../../components/SectionTitle/SectionTitle';
import { VideoPlayer } from '../../components/VideoPlayer/VideoPlayer';
import { videoPageContent, videos } from '../../data/videos';
import { useReveal } from '../../hooks/useReveal';
import type { Video } from '../../types';
import styles from './VideoPage.module.css';

/** Splits a data text into paragraphs on blank lines. */
function toParagraphs(text: string): string[] {
  return text
    .split(/\n\s*\n/)
    .map((paragraph) => paragraph.trim())
    .filter(Boolean);
}

function VideoBlock({ video }: { video: Video }) {
  const { ref, isRevealed } = useReveal<HTMLElement>();
  const titleId = `${video.id}-title`;
  //const summaryTitleId = `${video.id}-summary-title`;

  return (
    <section
      ref={ref}
      aria-labelledby={titleId}
      className={`${styles.video} reveal ${isRevealed ? 'isRevealed' : ''}`}
    >
      <h2 id={titleId} className={styles.title}>
        {video.title}
      </h2>
      <div className={styles.intro}>
        {toParagraphs(video.intro).map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
      </div>
      <VideoPlayer video={video} />
      
    </section>
  );
}

export function VideoPage() {
  return (
    <div className={styles.page}>
      <header className={`container ${styles.header}`}>
        <SectionTitle as="h1" title={videoPageContent.title} subtitle={videoPageContent.subtitle} />
      </header>

      {videos.map((video) => (
        <VideoBlock key={video.id} video={video} />
      ))}
    </div>
  );
}
