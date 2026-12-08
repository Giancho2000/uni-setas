import { useState } from 'react';
import { ui } from '../../data/ui';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import type { Video } from '../../types';
import { extractDriveFileId, getDrivePreviewUrl } from '../../utils/drive';
import { VideoFallbackLink } from '../VideoFallbackLink/VideoFallbackLink';
import { VideoUnavailable } from '../VideoUnavailable/VideoUnavailable';
import styles from './VideoPlayer.module.css';

interface VideoPlayerProps {
  video: Video;
}

interface DriveFrameProps {
  fileId: string;
  title: string;
}

/** 16:9 box with the Drive iframe and a same-size loading placeholder until it loads. */
function DriveFrame({ fileId, title }: DriveFrameProps) {
  const [loaded, setLoaded] = useState(false);
  const reducedMotion = useReducedMotion();

  return (
    <div className={styles.frame} data-video-frame="">
      {!loaded && (
        <div role="status" className={styles.skeleton} data-animated={!reducedMotion}>
          <span className={styles.spinner} aria-hidden="true" />
          <span className="sr-only">{ui.video.loading}</span>
        </div>
      )}
      <iframe
        className={styles.iframe}
        src={getDrivePreviewUrl(fileId)}
        title={ui.video.playerTitle(title)}
        loading="lazy"
        allow="autoplay; fullscreen; picture-in-picture"
        allowFullScreen
        onLoad={() => setLoaded(true)}
      />
    </div>
  );
}

/** Player for a project video hosted on Google Drive, with fallback link and error state. */
export function VideoPlayer({ video }: VideoPlayerProps) {
  const fileId = extractDriveFileId(video.driveUrl);
  if (fileId === null) return <VideoUnavailable />;

  return (
    <div className={styles.player}>
      {/* `key` remounts the frame when the video changes, so the loading state resets. */}
      <DriveFrame key={fileId} fileId={fileId} title={video.title} />
      <VideoFallbackLink fileId={fileId} />
    </div>
  );
}
