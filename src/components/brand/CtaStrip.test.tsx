import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { describe, expect, it, vi } from 'vitest';
import { htmlToText } from '../../lib/llmsTxt';
import { CtaStrip } from './CtaStrip';

const content = vi.hoisted(() => ({ footer: {} as Record<string, string> }));
vi.mock('../../lib/useContent', () => ({ useContent: () => content.footer }));

const renderStrip = () =>
  render(
    <MemoryRouter>
      <CtaStrip text="See how this would work for your business." actionLabel="Schedule a security assessment" />
    </MemoryRouter>,
  );

// Owner, 2027-01-01: nothing on a long page engaged a reader toward a call to
// action. The strip repeats the page's one next step between two sections.
describe('CtaStrip', () => {
  it("repeats the page's next step and the number to call, without a heading", () => {
    content.footer = {};
    const { container } = renderStrip();

    expect(screen.getByRole('link', { name: 'Schedule a security assessment' })).toHaveAttribute('href', '/contact');
    expect(screen.getByRole('link', { name: '(561) 564-1846' })).toHaveAttribute('href', 'tel:5615641846');
    expect(container.querySelectorAll('h1, h2, h3, h4, h5, h6')).toHaveLength(0);
    expect(container.querySelector('p')?.textContent).toBe('See how this would work for your business.');
    // The moving light is decoration.
    expect(container.querySelector('.nw-cta-strip-light')).toHaveAttribute('aria-hidden', 'true');
  });

  it("takes the phone number the footer's CMS row holds", () => {
    content.footer = { phone: '(954) 555-0142' };
    renderStrip();

    expect(screen.getByRole('link', { name: '(954) 555-0142' })).toHaveAttribute('href', 'tel:9545550142');
  });

  it('is an aside that search snippets and llms-full.txt leave out', () => {
    content.footer = {};
    const { container } = renderStrip();
    const strip = screen.getByTestId('cta-strip');

    expect(strip.tagName).toBe('ASIDE');
    expect(strip).toHaveAttribute('data-nosnippet');
    expect(htmlToText(`<main><h2>Security framework</h2><p>Kept.</p>${container.innerHTML}</main>`)).not.toContain('See how this would work');
  });
});
