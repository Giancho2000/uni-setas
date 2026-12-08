import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { ui } from '../../data/ui';
import { VideoUnavailable } from './VideoUnavailable';

describe('VideoUnavailable', () => {
  it('renders a friendly status message with a decorative icon', () => {
    const { container } = render(<VideoUnavailable />);
    const status = screen.getByRole('status');
    expect(status).toHaveTextContent(ui.video.unavailableTitle);
    expect(status).toHaveTextContent(ui.video.unavailableText);
    const icon = container.querySelector('svg');
    expect(icon).toHaveAttribute('aria-hidden', 'true');
  });
});
