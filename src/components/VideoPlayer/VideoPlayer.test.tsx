import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import type { Video } from '../../types';
import { VideoPlayer } from './VideoPlayer';

const video: Video = {
  id: 'demo',
  title: 'Cosecha de orellanas',
  intro: 'Intro',
  summary: 'Resumen',
  driveUrl: 'https://drive.google.com/file/d/1AbCdEfGhIjK/view?usp=sharing',
};

describe('VideoPlayer with a valid Drive link', () => {
  it('renders the Drive preview iframe with accessible title and fullscreen, no autoplay', () => {
    const { container } = render(<VideoPlayer video={video} />);
    const iframes = container.querySelectorAll('iframe');
    expect(iframes).toHaveLength(1);
    const iframe = iframes[0]!;
    expect(iframe).toHaveAttribute('src', 'https://drive.google.com/file/d/1AbCdEfGhIjK/preview');
    expect(iframe.getAttribute('src')).not.toMatch(/autoplay/i);
    expect(iframe).toHaveAttribute('title', 'Video del proyecto: Cosecha de orellanas');
    expect(iframe).toHaveAttribute('loading', 'lazy');
    expect(iframe).toHaveAttribute('allow', 'autoplay; fullscreen; picture-in-picture');
    expect(iframe).toHaveAttribute('allowfullscreen');
    expect(iframe).not.toHaveAttribute('sandbox');
    expect(iframe.closest('[data-video-frame]')).not.toBeNull();
  });

  it('shows a loading placeholder until the iframe loads', () => {
    const { container } = render(<VideoPlayer video={video} />);
    expect(screen.getByRole('status')).toHaveTextContent('Cargando video…');
    fireEvent.load(container.querySelector('iframe')!);
    expect(screen.queryByRole('status')).not.toBeInTheDocument();
    expect(container.querySelector('iframe')).toBeInTheDocument();
  });
});

describe('VideoPlayer when the link changes', () => {
  it('switches the iframe and fallback link and shows the loading state again', () => {
    const { container, rerender } = render(<VideoPlayer video={video} />);
    fireEvent.load(container.querySelector('iframe')!);
    expect(screen.queryByRole('status')).not.toBeInTheDocument();

    rerender(
      <VideoPlayer
        video={{ ...video, driveUrl: 'https://drive.google.com/open?id=9ZyXwVuTsRqP' }}
      />,
    );
    expect(container.querySelector('iframe')).toHaveAttribute(
      'src',
      'https://drive.google.com/file/d/9ZyXwVuTsRqP/preview',
    );
    expect(screen.getByRole('link')).toHaveAttribute(
      'href',
      'https://drive.google.com/file/d/9ZyXwVuTsRqP/view',
    );
    expect(screen.getByRole('status')).toHaveTextContent('Cargando video…');
    fireEvent.load(container.querySelector('iframe')!);
    expect(screen.queryByRole('status')).not.toBeInTheDocument();
  });
});

describe('VideoPlayer with an empty or invalid link', () => {
  it.each([
    [''],
    ['https://youtube.com/watch?v=x'],
    ['https://drive.google.com/drive/folders/1AbCdEfGhIjK'],
    ['javascript:alert(1)'],
  ])('shows the friendly message instead of the player for %j', (driveUrl) => {
    const { container } = render(<VideoPlayer video={{ ...video, driveUrl }} />);
    expect(container.querySelector('iframe')).toBeNull();
    expect(container.querySelector('a[href*="drive.google.com"]')).toBeNull();
    expect(screen.getByRole('status')).toHaveTextContent('El video no está disponible por ahora');
    if (driveUrl) expect(container).not.toHaveTextContent(driveUrl);
  });
});
