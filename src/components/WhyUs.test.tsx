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

// Owner, 2027-01-01: "Option a" (the card-grid mockups). On a light band the six
// reasons and the three steps are ledger rows; the homepage's dark bands keep
// the framed panels the owner asked for on 2026-12-26.
describe('WhyUs rows', () => {
  beforeEach(() => {
    vi.mocked(useContent).mockReturnValue({});
  });

  it('lists the reasons as rows and the steps as numbered rows on a light band', () => {
    const { container } = render(
      <MemoryRouter>
        <WhyUs variant="page" />
      </MemoryRouter>,
    );
    const ledgers = [...container.querySelectorAll('[data-role="ledger"]')];

    expect(ledgers).toHaveLength(2);
    const [reasons, steps] = ledgers;
    expect(reasons.querySelectorAll('article.nw-ledger-row')).toHaveLength(6);
    expect(steps.tagName).toBe('OL');
    expect([...steps.querySelectorAll('li.nw-ledger-row > span[aria-hidden="true"]')].map((numeral) => numeral.textContent)).toEqual(['01', '02', '03']);
    expect([...steps.querySelectorAll('h3')].map((title) => title.textContent)).toEqual(['Assessment', 'Planning', 'Implementation & Support']);
    // No boxed cards, and no icon tiles, anywhere in the band.
    expect(container.querySelector('.nw-surface, .nw-panel-dark, .nw-icon-signal, article.rounded-lg, li.rounded-lg')).toBeNull();
  });

  it('gives each of the six reasons its own icon', () => {
    const { container } = render(
      <MemoryRouter>
        <WhyUs variant="page" />
      </MemoryRouter>,
    );
    const icons = [...container.querySelectorAll('[data-role="ledger"] article svg')].map((icon) => icon.getAttribute('class')?.match(/lucide-[a-z0-9-]+/)?.[0]);

    expect(icons).toHaveLength(6);
    expect(new Set(icons).size).toBe(6);
  });

  it('keeps the framed panels on the homepage\'s dark band, and no rows', () => {
    const { container } = render(
      <MemoryRouter>
        <WhyUs tone="deep" />
      </MemoryRouter>,
    );

    expect(container.querySelector('[data-role="ledger"]')).toBeNull();
    expect(container.querySelectorAll('article.nw-panel-dark')).toHaveLength(6);
    expect(container.querySelectorAll('ol > li.nw-panel-dark')).toHaveLength(3);
  });

  it('shows the CMS row\'s reasons in the rows', () => {
    vi.mocked(useContent).mockReturnValue({ feature_cards: JSON.stringify([{ title: 'Stored reason', desc: 'Stored text.' }]) });
    const { container } = render(
      <MemoryRouter>
        <WhyUs variant="page" />
      </MemoryRouter>,
    );
    const row = container.querySelector('[data-role="ledger"] article') as HTMLElement;

    expect(row.querySelector('h3')?.textContent).toBe('Stored reason');
    expect(row.textContent).toContain('Stored text.');
  });
});

