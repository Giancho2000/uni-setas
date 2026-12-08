import { describe, expect, it } from 'vitest';
import { videoPageContent, videos } from '../videos';

describe('videos data', () => {
  it('has at least one video with unique kebab-case ids', () => {
    expect(videos.length).toBeGreaterThanOrEqual(1);
    const ids = videos.map((video) => video.id);
    expect(new Set(ids).size).toBe(ids.length);
    for (const id of ids) expect(id).toMatch(/^[a-z0-9]+(-[a-z0-9]+)*$/);
  });

  it('has non-empty texts and a string drive link (may be empty)', () => {
    for (const video of videos) {
      expect(video.title.trim()).not.toBe('');
      expect(video.intro.trim()).not.toBe('');
      expect(typeof video.driveUrl).toBe('string');
    }
  });

  it('has the page heading content', () => {
    expect(videoPageContent.title.trim()).not.toBe('');
    expect(videoPageContent.subtitle.trim()).not.toBe('');
  });
});
