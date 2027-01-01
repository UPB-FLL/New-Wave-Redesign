import { render, screen } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import About, { ABOUT_DEFAULT_TITLE } from './About';

vi.mock('../lib/useContent', () => ({ useContent: vi.fn() }));
const { useContent } = await import('../lib/useContent');

// Owner, 2026-12-31: the About page's fallbacks say South Florida, not Fort
// Lauderdale. Production's CMS has no why_reason2_desc row, so that fallback
// is the text /about shows; the CMS rows it does have are the CMS's own.
describe('About fallbacks', () => {
  beforeEach(() => {
    vi.mocked(useContent).mockReturnValue({});
  });

  it('name South Florida, never Fort Lauderdale, when the CMS has nothing', () => {
    const { container } = render(<About />);
    expect(screen.getByText('A South Florida team that understands the organizations and industries it serves.')).toBeInTheDocument();
    expect(screen.getByText(/^Based in South Florida, our certified engineers/)).toBeInTheDocument();
    expect(screen.getByText(/IT for businesses across\s+South Florida/)).toBeInTheDocument();
    expect(container.textContent).not.toMatch(/Fort Lauderdale/i);
  });

  it('give /about a South Florida headline when the CMS has none', () => {
    expect(ABOUT_DEFAULT_TITLE).toBe("South Florida's trusted IT partner");
  });

  it('still show what the CMS stores', () => {
    vi.mocked(useContent).mockReturnValue({ why_reason2_desc: 'Stored reason.' });
    render(<About />);
    expect(screen.getByText('Stored reason.')).toBeInTheDocument();
  });
});
