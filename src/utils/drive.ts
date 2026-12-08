const DRIVE_HOST = 'drive.google.com';
const FILE_ID = /^[A-Za-z0-9_-]{10,}$/;

/**
 * Extracts the file id from a Google Drive share link (or a bare id).
 * Accepts `/file/d/ID/...`, `open?id=ID` and `uc?id=ID` on drive.google.com only.
 * Returns `null` for anything else (other hosts, folders, other schemes, empty input). Never throws.
 */
export function extractDriveFileId(input: string): string | null {
  const value = input.trim();
  if (!value) return null;
  if (FILE_ID.test(value)) return value;

  let url: URL;
  try {
    url = new URL(value);
  } catch {
    return null;
  }

  if (url.protocol !== 'https:' && url.protocol !== 'http:') return null;
  if (url.hostname !== DRIVE_HOST) return null;

  const segments = url.pathname.split('/').filter(Boolean);
  const fileIndex = segments.indexOf('file');
  const candidate =
    fileIndex !== -1 && segments[fileIndex + 1] === 'd'
      ? segments[fileIndex + 2]
      : url.searchParams.get('id');

  return candidate && FILE_ID.test(candidate) ? candidate : null;
}

/**
 * The only allowed builders of Drive URLs. They must receive an id returned by
 * `extractDriveFileId`; never put a raw share link in an `src` or `href`.
 */
export function getDrivePreviewUrl(id: string): string {
  return `https://${DRIVE_HOST}/file/d/${encodeURIComponent(id)}/preview`;
}

export function getDriveViewUrl(id: string): string {
  return `https://${DRIVE_HOST}/file/d/${encodeURIComponent(id)}/view`;
}
