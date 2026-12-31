import { readFileSync } from 'node:fs';
import path from 'node:path';
import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import WhyUs from './WhyUs';

vi.mock('../lib/useContent', () => ({ useContent: vi.fn() }));
const { useContent } = await import('../lib/useContent');

// Owner, 2026-12-31: the Why Us checklist's "Local Fort Lauderdale team" says
// South Florida too (the hero's "Local" stat says "South Florida team" since
// 2026-12-29). The code default and the CMS row (migration 20261231120000)
// say the same.
const MIGRATION = path.resolve(__dirname, '../../supabase/migrations/20261231120000_whyus_proof_point_south_florida_team.sql');

function renderWhyUs() {
  return render(
    <MemoryRouter>
      <WhyUs />
    </MemoryRouter>,
  );
}

describe('WhyUs checklist', () => {
  beforeEach(() => {
    vi.mocked(useContent).mockReturnValue({});
  });

  it('says "Local South Florida team" by default, and no checklist item names Fort Lauderdale', () => {
    renderWhyUs();
    expect(screen.getByText('Local South Florida team')).toBeInTheDocument();
    const items = screen.getAllByRole('listitem').map((li) => li.textContent ?? '');
    expect(items.some((text) => /Fort Lauderdale/i.test(text))).toBe(false);
  });

  it('shows the CMS row the migration writes: the same item, the other four unchanged', () => {
    const written = readFileSync(MIGRATION, 'utf8').match(/\$t\$(.*?)\$t\$/s)?.[1] ?? '';
    expect(JSON.parse(written)).toEqual([
      'No long-term contracts required',
      'Flat-rate transparent pricing',
      'Local South Florida team',
      'Dedicated account manager for every client',
      'Proactive — we fix issues before you notice them',
    ]);

    vi.mocked(useContent).mockReturnValue({ proof_points: written });
    renderWhyUs();
    expect(screen.getByText('Local South Florida team')).toBeInTheDocument();
    expect(screen.getByText('Proactive — we fix issues before you notice them')).toBeInTheDocument();
  });
});
