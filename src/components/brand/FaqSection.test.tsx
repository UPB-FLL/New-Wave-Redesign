import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { FaqSection } from './FaqSection';

const items = [
  { question: 'Is the price list published?', answer: 'Yes. Every monthly rate is on the pricing page.' },
  { question: 'Is there a long-term contract?', answer: 'No. Support runs without a long-term contract.' },
];

describe('FaqSection', () => {
  it('titles the band and shows every question with its answer', () => {
    const { container } = render(<FaqSection items={items} />);

    expect(container.querySelector('h2')?.textContent).toBe('Frequently asked questions');
    expect([...container.querySelectorAll('h3')].map((question) => question.textContent)).toEqual(items.map((item) => item.question));
    expect([...container.querySelectorAll('p')].map((answer) => answer.textContent)).toEqual(items.map((item) => item.answer));
    expect(container.querySelector('details, aside, script')).toBeNull();
  });

  // Owner, 2027-01-01: the half of the band beside the questions was empty; a page may put its next step there.
  it('sets a block beside the questions when given one, and is unchanged without', () => {
    const plain = render(<FaqSection items={items} />);
    const list = plain.container.querySelector('.nw-measure') as HTMLElement;
    expect(list.parentElement?.className).toContain('max-w-7xl');
    plain.unmount();

    const { container } = render(<FaqSection items={items} aside={<a href="/contact">Request an assessment</a>} />);
    const aside = container.querySelector('aside') as HTMLElement;
    expect(aside).toHaveClass('hidden', 'lg:block');
    expect(aside).toHaveAttribute('data-nosnippet');
    expect(aside).toHaveAccessibleName('Ask the team');
    expect(aside.querySelector('h3')).toBeNull();
    // The questions are still every answer in the open, outside the aside.
    expect([...container.querySelectorAll('h3')].map((question) => question.textContent)).toEqual(items.map((item) => item.question));
    expect(container.querySelector('details')).toBeNull();
  });

  it('takes a title and a band tone', () => {
    const white = render(<FaqSection title="Pricing questions" items={items} />);
    expect(white.container.querySelector('h2')?.textContent).toBe('Pricing questions');
    expect(white.container.querySelector('section')?.className).toContain('bg-[var(--nw-pure-white)]');
    white.unmount();

    const base = render(<FaqSection items={items} tone="base" />);
    expect(base.container.querySelector('section')?.className).not.toContain('bg-[var(--nw-pure-white)]');
  });

  // Design audit, 2026-12-31: answers ran 89 to 95 characters a line in the 768px column.
  it('keeps the answers to a readable measure', () => {
    const { container } = render(<FaqSection items={items} />);
    const list = container.querySelector('h3')?.parentElement?.parentElement;

    expect(list?.className).toContain('nw-measure');
    expect(list?.className).not.toContain('max-w-3xl');
  });

  it('renders nothing without questions', () => {
    const { container } = render(<FaqSection items={[]} />);

    expect(container.innerHTML).toBe('');
  });
});
