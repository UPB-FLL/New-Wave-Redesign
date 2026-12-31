import { readFileSync } from 'node:fs';
import path from 'node:path';
import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import Footer from './Footer';

vi.mock('../lib/useContent', () => ({ useContent: vi.fn() }));
const { useContent } = await import('../lib/useContent');

// Owner, 2026-12-31: the footer's fallback tagline says what the CMS row
// footer.tagline says (migration 20261231130000), so a missing row shows the
// same words.
const MIGRATION = path.resolve(__dirname, '../../supabase/migrations/20261231130000_site_wide_south_florida.sql');
const TAGLINE = "South Florida's trusted IT services partner. Protecting and powering businesses across the region.";

function renderFooter() {
  return render(
    <MemoryRouter>
      <Footer />
    </MemoryRouter>,
  );
}

describe('Footer tagline', () => {
  beforeEach(() => {
    vi.mocked(useContent).mockReturnValue({});
  });

  it('falls back to the tagline the CMS row holds', () => {
    renderFooter();
    expect(screen.getByText(TAGLINE)).toBeInTheDocument();
  });

  it('is the value the migration writes to footer.tagline', () => {
    const migration = readFileSync(MIGRATION, 'utf8');
    const statement = migration.split('update public.site_content').find((part) => part.includes("where section = 'footer' and key = 'tagline'")) ?? '';
    const written = statement.match(/set value = E'((?:[^'\\]|\\.)*)'/)?.[1];
    expect(written?.replace(/\\'/g, "'")).toBe(TAGLINE);
  });

  it('still shows what the CMS stores', () => {
    vi.mocked(useContent).mockReturnValue({ tagline: 'Stored tagline.' });
    renderFooter();
    expect(screen.getByText('Stored tagline.')).toBeInTheDocument();
    expect(screen.queryByText(TAGLINE)).toBeNull();
  });
});

// Design audit, 2026-12-31: on a phone the footer's links were 20px tall and its
// social icons 36px. Every one is a 44px target there now, and the icons beside
// the labels are marked as decoration.
describe('Footer tap targets and icons', () => {
  beforeEach(() => {
    vi.mocked(useContent).mockReturnValue({});
  });

  it('gives every link a 44px target on phones and the line of text it was from sm up', () => {
    const { container } = renderFooter();
    const links = [...container.querySelectorAll<HTMLAnchorElement>('footer ul a, footer .border-t a')];
    expect(links.length).toBeGreaterThan(20);
    for (const link of links) {
      expect(link, link.textContent ?? '').toHaveClass('min-h-[44px]', 'min-w-[44px]', 'sm:min-h-0', 'sm:min-w-0');
    }
    for (const row of [screen.getByRole('link', { name: '(561) 564-1846' }), screen.getByRole('link', { name: 'support@newwaveitfl.com' })]) {
      expect(row).toHaveClass('min-h-[44px]', 'sm:min-h-0');
    }
  });

  it('makes the social icons 44px squares with names', () => {
    renderFooter();
    for (const name of ['LinkedIn', 'Facebook', 'X (Twitter)']) {
      expect(screen.getByRole('link', { name })).toHaveClass('h-11', 'w-11');
    }
  });

  it('hides every decorative icon from screen readers', () => {
    const { container } = renderFooter();
    const icons = [...container.querySelectorAll('footer svg.lucide')];
    expect(icons.length).toBeGreaterThanOrEqual(6);
    for (const icon of icons) expect(icon.getAttribute('aria-hidden')).toBe('true');
  });
});
