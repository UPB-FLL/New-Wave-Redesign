import { createHash } from 'node:crypto';
import { readFileSync, readdirSync } from 'node:fs';
import path from 'node:path';
import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import WhyUs, { WHYUS_DEFAULT_CTA } from './WhyUs';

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

// Owner, 2027-01-01: "Align homepage buttons". The homepage's hero button said "Get a Free
// Assessment" and the Why Us button "Schedule a Free Assessment": two CMS rows. The Why Us row
// (migration 20270101130000) and the code default take the hero's words.
describe('WhyUs button label', () => {
  const file = (relative: string) => readFileSync(path.resolve(__dirname, '../..', relative), 'utf8');
  const md5 = (text: string) => createHash('md5').update(text).digest('hex');
  const snapshot = JSON.parse(file('docs/geo/evidence/2027-01-01/site_content-whyus-cta-label.snapshot.json'));
  const migration = file('supabase/migrations/20270101130000_whyus_cta_label_matches_hero.sql');
  const restore = file('supabase/rollbacks/20270101130000_restore_whyus_cta_label.sql');
  const written = (sql: string) => sql.match(/\$t\$(.*?)\$t\$/s)?.[1];
  const guard = (sql: string) => sql.match(/md5\(value\) = '([0-9a-f]{32})'/)?.[1];

  beforeEach(() => {
    vi.mocked(useContent).mockReturnValue({});
  });

  it('says "Get a Free Assessment" by default, on the homepage band', () => {
    const { container } = renderWhyUs();
    const buttons = [...container.querySelectorAll('a.btn-primary[href="/contact"]')];
    expect(buttons.map((button) => button.textContent)).toEqual(['Get a Free Assessment']);
    expect(WHYUS_DEFAULT_CTA).toBe('Get a Free Assessment');
  });

  it('writes the hero button\'s words to the CMS row, only over the row as it was read', () => {
    expect(written(migration)).toBe(snapshot.matches.value);
    expect(written(migration)).toBe(WHYUS_DEFAULT_CTA);
    expect(migration).toMatch(/where section = 'whyus' and key = 'cta_label'/);
    // The guard is the checksum of the row the snapshot holds, so an edit made since is left alone.
    expect(snapshot.md5).toBe(md5(snapshot.value));
    expect(guard(migration)).toBe(snapshot.md5);
    expect(snapshot.matches.md5).toBe(md5(snapshot.matches.value));
  });

  // Another PR's migration took 20270101120000 the same afternoon; Supabase refuses two files with
  // one version, and the version is the history table's key. This one is 20270101130000.
  it('shares its version with no other migration file', () => {
    const versions = readdirSync(path.resolve(__dirname, '../../supabase/migrations')).map((name) => name.split('_')[0]);
    expect(versions.filter((version) => version === '20270101130000')).toHaveLength(1);
    expect(versions.filter((version, index) => versions.indexOf(version) !== index)).toEqual([]);
  });

  it('has an exact restore: the old label, only over what the migration wrote', () => {
    expect(written(restore)).toBe(snapshot.value);
    expect(restore).toMatch(/where section = 'whyus' and key = 'cta_label'/);
    expect(guard(restore)).toBe(md5(written(migration) ?? ''));
  });

  it('shows the CMS row the migration writes', () => {
    vi.mocked(useContent).mockReturnValue({ cta_label: written(migration) ?? '' });
    const { container } = renderWhyUs();
    expect(container.querySelector('a.btn-primary[href="/contact"]')?.textContent).toBe('Get a Free Assessment');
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

