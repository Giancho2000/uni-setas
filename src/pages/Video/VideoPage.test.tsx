import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import type { Video } from '../../types';
import { VideoPage } from './VideoPage';

const mockData = vi.hoisted(() => ({
  videoPageContent: { title: 'Video', subtitle: 'Conoce el proyecto en video.' },
  videos: [] as Video[],
}));

vi.mock('../../data/videos', () => mockData);

const VALID: Video = {
  id: 'video-prueba',
  title: 'Cosecha de orellanas',
  intro: 'Introducción del video.',
  //summary: 'Resumen del contenido del video.',
  driveUrl: 'https://drive.google.com/file/d/1AbCdEfGhIjK/view?usp=sharing',
};

function renderPage(video: Video) {
  mockData.videos = [video];
  return render(
    <MemoryRouter>
      <VideoPage />
    </MemoryRouter>,
  );
}

describe('VideoPage', () => {
  beforeEach(() => {
    mockData.videos = [];
  });

  it('renders the page heading, one h2 per video and the player', () => {
    const { container } = renderPage(VALID);
    expect(screen.getByRole('heading', { level: 1, name: 'Video' })).toBeInTheDocument();
    expect(
      screen.getByRole('heading', { level: 2, name: 'Cosecha de orellanas' }),
    ).toBeInTheDocument();
    const iframe = container.querySelector('iframe');
    expect(iframe).toHaveAttribute('title', 'Video del proyecto: Cosecha de orellanas');
  });

  it('shows title, intro, player, fallback link and summary in that order', () => {
    const { container } = renderPage(VALID);
    const title = screen.getByRole('heading', { level: 2, name: 'Cosecha de orellanas' });
    const intro = screen.getByText('Introducción del video.');
    const iframe = container.querySelector('iframe')!;
    const fallback = screen.getByRole('link', { name: /Ábrelo en Google Drive/ });
    const summaryTitle = screen.getByRole('heading', { level: 3, name: 'Resumen del video' });
    const summary = screen.getByText('Resumen del contenido del video.');

    const ordered = [title, intro, iframe, fallback, summaryTitle, summary];
    for (let i = 1; i < ordered.length; i += 1) {
      expect(
        ordered[i - 1]!.compareDocumentPosition(ordered[i]!) & Node.DOCUMENT_POSITION_FOLLOWING,
      ).toBeTruthy();
    }
  });

  it('keeps headings, intro and summary when the link is empty, showing the message', () => {
    const { container } = renderPage({ ...VALID, driveUrl: '' });
    expect(screen.getByRole('heading', { level: 1, name: 'Video' })).toBeInTheDocument();
    expect(
      screen.getByRole('heading', { level: 2, name: 'Cosecha de orellanas' }),
    ).toBeInTheDocument();
    expect(screen.getByText('Introducción del video.')).toBeInTheDocument();
    expect(screen.getByText('Resumen del contenido del video.')).toBeInTheDocument();
    expect(screen.getByText('El video no está disponible por ahora')).toBeInTheDocument();
    expect(container.querySelector('iframe')).toBeNull();
    expect(screen.queryByRole('link', { name: /Google Drive/ })).not.toBeInTheDocument();
  });

  it('splits intro and summary into paragraphs on blank lines', () => {
    renderPage({ ...VALID });
    expect(screen.getByText('Primer párrafo.').tagName).toBe('P');
    expect(screen.getByText('Segundo párrafo.').tagName).toBe('P');
  });
});
