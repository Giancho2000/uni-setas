import { ExternalLink } from 'lucide-react';
import { ui } from '../../data/ui';
import { getDriveViewUrl } from '../../utils/drive';
import styles from './VideoFallbackLink.module.css';

interface VideoFallbackLinkProps {
  /** Drive file id, already validated with `extractDriveFileId`. */
  fileId: string;
}

/** Discreet backup link that opens the video in Google Drive in a new tab. */
export function VideoFallbackLink({ fileId }: VideoFallbackLinkProps) {
  return (
    <p className={styles.wrapper}>
      <a
        className={styles.link}
        href={getDriveViewUrl(fileId)}
        target="_blank"
        rel="noopener noreferrer"
      >
        {ui.video.fallbackLink}
        <ExternalLink aria-hidden="true" className={styles.icon} />
        <span className="sr-only"> {ui.video.newTab}</span>
      </a>
    </p>
  );
}
