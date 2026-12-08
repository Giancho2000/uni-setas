import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { VideoFallbackLink } from './VideoFallbackLink';

describe('VideoFallbackLink', () => {
  it('opens the Drive view page in a new tab, safely, and announces it', () => {
    render(<VideoFallbackLink fileId="1AbCdEfGhIjK" />);
    const link = screen.getByRole('link');
    expect(link).toHaveAccessibleName(/¿No se reproduce\? Ábrelo en Google Drive/);
    expect(link).toHaveAccessibleName(/\(abre en una pestaña nueva\)/);
    expect(link).toHaveAttribute('href', 'https://drive.google.com/file/d/1AbCdEfGhIjK/view');
    expect(link).toHaveAttribute('target', '_blank');
    const rel = link.getAttribute('rel') ?? '';
    expect(rel).toContain('noopener');
    expect(rel).toContain('noreferrer');
  });
});
