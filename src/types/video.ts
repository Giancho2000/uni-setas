/** A project video hosted on Google Drive. Declared only in `src/data/videos.ts`. */
export interface Video {
  /** Unique kebab-case id, used for keys and heading anchors, e.g. `video-proyecto`. */
  id: string;
  /** Video title (es-CO). Also used to build the iframe's accessible title. */
  title: string;
  /** Short introduction shown above the player (es-CO). A blank line starts a new paragraph. */
  intro: string;
  /** Text summary of the video, the alternative for people who don't play it. */
  //summary: string;
  /** Google Drive share link, pasted as-is ("Compartir" → "Copiar enlace"). Empty = not configured. */
  driveUrl: string;
}
