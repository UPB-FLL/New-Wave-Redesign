import { render, screen } from '@testing-library/react';
import { Shield } from 'lucide-react';
import { describe, expect, it } from 'vitest';
import { Ledger, LedgerRow } from './Ledger';

// Owner, 2027-01-01: "Option a" (the card-grid mockups from the design audit).
// A group of repeated cards is a ledger now: rows under hairlines, with no box,
// no fill, no radius and no icon tile.

describe('Ledger', () => {
  it('lists rows under hairlines, each an article with its heading and text', () => {
    const { container } = render(
      <Ledger className="mt-10">
        <LedgerRow icon={Shield} title="Daily Operations" description="Monitoring and patching." />
        <LedgerRow title="Protection & Recovery" description="Backups and recovery planning.">
          <p>More under the description.</p>
        </LedgerRow>
      </Ledger>,
    );
    const ledger = container.querySelector('[data-role="ledger"]') as HTMLElement;

    expect(ledger.tagName).toBe('DIV');
    expect(ledger).toHaveClass('nw-ledger', 'mt-10');
    expect(ledger).not.toHaveClass('nw-ledger-dark');
    const rows = [...ledger.children];
    expect(rows.map((row) => row.tagName)).toEqual(['ARTICLE', 'ARTICLE']);
    for (const row of rows) expect(row).toHaveClass('nw-ledger-row');
    expect(screen.getAllByRole('heading', { level: 3 }).map((heading) => heading.textContent)).toEqual(['Daily Operations', 'Protection & Recovery']);
    expect(rows[0].textContent).toContain('Monitoring and patching.');
    expect(rows[1].textContent).toContain('More under the description.');
  });

  it('is never a box: no radius, border box, fill, shadow or icon tile', () => {
    const { container } = render(
      <Ledger>
        <LedgerRow icon={Shield} title="One" description="Text." />
        <LedgerRow layout="stacked" icon={Shield} title="Two" description="Text." />
      </Ledger>,
    );
    for (const el of container.querySelectorAll('[class]')) {
      const classes = el.getAttribute('class') ?? '';
      expect(classes).not.toMatch(/\brounded|\bshadow|\bnw-surface|\bnw-panel|\bnw-icon-signal|(^|\s)border(\s|$)|\bbg-/);
    }
    expect(container.querySelector('[style]')).toBeNull();
  });

  it('puts a small decorative icon beside the name', () => {
    const { container } = render(
      <Ledger>
        <LedgerRow icon={Shield} title="One" description="Text." />
      </Ledger>,
    );
    const icon = container.querySelector('svg') as SVGElement;

    expect(icon.getAttribute('aria-hidden')).toBe('true');
    expect(icon.getAttribute('width')).toBe('20');
    expect(icon.parentElement?.querySelector('h3')?.textContent).toBe('One');
  });

  it('numbers steps taken in order, as an ordered list', () => {
    const { container } = render(
      <Ledger as="ol">
        <LedgerRow as="li" step={1} title="Assessment" meta="Week 1" description="We learn how your team works." />
        <LedgerRow as="li" step={2} title="Planning" description="We build a roadmap." />
      </Ledger>,
    );
    const list = container.querySelector('ol') as HTMLOListElement;

    expect([...list.children].map((row) => row.tagName)).toEqual(['LI', 'LI']);
    const numerals = [...list.querySelectorAll('span[aria-hidden="true"]')].map((numeral) => numeral.textContent);
    expect(numerals).toEqual(['01', '02']);
    expect(list.querySelector('svg')).toBeNull();
    expect(screen.getByText('Week 1')).toHaveClass('nw-meta');
  });

  it("reads a step's timing before its name, and any other row's label after its name", () => {
    const { container } = render(
      <Ledger>
        <LedgerRow step={1} title="Security Assessment" meta="Week 1" description="A review." />
        <LedgerRow title="Ransomware" meta="Critical risk" description="Behavior analysis." />
        <LedgerRow layout="stacked" title="Phishing" meta="High risk" description="Email defenses." />
      </Ledger>,
    );
    const [step, row, stacked] = [...container.querySelectorAll('.nw-ledger-row')].map((element) => element.textContent);

    expect(step).toBe('01Week 1Security AssessmentA review.');
    // Under its own heading: llms-full.txt files a paragraph under the heading before it.
    expect(row).toBe('RansomwareCritical riskBehavior analysis.');
    expect(stacked).toBe('PhishingHigh riskEmail defenses.');
  });

  it('lays a full-width row name-left and text-right, and a narrow one stacked', () => {
    const { container } = render(
      <Ledger>
        <LedgerRow title="Wide" description="Text." />
        <LedgerRow layout="stacked" title="Stacked" description="Text." />
      </Ledger>,
    );
    const [wide, stacked] = [...container.querySelectorAll('.nw-ledger-row')];

    expect(wide.className).toContain('md:grid-cols-[minmax(0,1fr)_minmax(0,2fr)]');
    // The wide row's text keeps the reading measure.
    expect(wide.querySelector('p')).toHaveClass('nw-measure', 'text-base');
    expect(stacked).toHaveClass('flex');
    expect(stacked.querySelector('p')).toHaveClass('text-sm');
  });

  it('takes two columns of rows, a dark band and a heading level', () => {
    const { container } = render(
      <Ledger as="ul" columns={2} tone="dark">
        <LedgerRow as="li" heading="h4" tone="dark" title="One" description="Text." />
      </Ledger>,
    );
    const list = container.querySelector('ul') as HTMLUListElement;

    expect(list).toHaveClass('nw-ledger', 'nw-ledger-dark', 'lg:grid-cols-2');
    expect(screen.getByRole('heading', { level: 4, name: 'One' })).toHaveClass('text-[var(--nw-cloud-white)]');
  });
});
