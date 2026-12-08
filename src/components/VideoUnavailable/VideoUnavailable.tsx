import { VideoOff } from 'lucide-react';
import { ui } from '../../data/ui';
import styles from './VideoUnavailable.module.css';

/** Friendly message shown in the player's place when the video link is empty or invalid. */
export function VideoUnavailable() {
  return (
    <div role="status" className={styles.box}>
      <VideoOff aria-hidden="true" className={styles.icon} />
      <p className={styles.title}>{ui.video.unavailableTitle}</p>
      <p className={styles.text}>{ui.video.unavailableText}</p>
    </div>
  );
}
