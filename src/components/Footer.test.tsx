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
