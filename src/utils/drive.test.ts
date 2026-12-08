import { describe, expect, it } from 'vitest';
import { extractDriveFileId, getDrivePreviewUrl, getDriveViewUrl } from './drive';

const ID = '1AbCdEfGhIjK';

describe('extractDriveFileId', () => {
  it.each([
    [`https://drive.google.com/file/d/${ID}/view?usp=sharing`],
    [`https://drive.google.com/file/d/${ID}/preview`],
    [`https://drive.google.com/open?id=${ID}`],
    [`https://drive.google.com/uc?id=${ID}&export=download`],
    [ID],
    [`  https://drive.google.com/file/d/${ID}/view  `],
  ])('returns the file id for %s', (input) => {
    expect(extractDriveFileId(input)).toBe(ID);
  });

  it.each([
    [''],
    ['   '],
    [`https://evil.com/file/d/${ID}/view`],
    [`https://drive.google.com.evil.com/file/d/${ID}/view`],
    ['javascript:alert(1)'],
    [`https://drive.google.com/drive/folders/${ID}`],
    ['https://drive.google.com/file/d/abc/view'],
    ['https://drive.google.com/file/d/1AbC%22onload%3D/view'],
    ['https://youtube.com/watch?v=x'],
  ])('returns null for %j', (input) => {
    expect(extractDriveFileId(input)).toBeNull();
  });

  it('never throws on malformed input', () => {
    expect(() => extractDriveFileId('http://[::1')).not.toThrow();
    expect(extractDriveFileId('http://[::1')).toBeNull();
  });
});

describe('Drive URL builders', () => {
  it('builds the embeddable preview URL', () => {
    expect(getDrivePreviewUrl(ID)).toBe(`https://drive.google.com/file/d/${ID}/preview`);
  });

  it('builds the view URL for the fallback link', () => {
    expect(getDriveViewUrl(ID)).toBe(`https://drive.google.com/file/d/${ID}/view`);
  });
});
