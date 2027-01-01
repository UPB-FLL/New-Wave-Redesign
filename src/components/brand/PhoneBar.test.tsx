import { act, render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { PhoneBar } from './PhoneBar';

vi.mock('../../lib/useContent', () => ({ useContent: () => ({}) }));

type Entry = { target: Element; isIntersecting: boolean };
let observed: Element[] = [];
let report: (entries: Entry[]) => void = () => undefined;

class FakeObserver {
  constructor(callback: (entries: Entry[]) => void) {
    report = callback;
  }
  observe(element: Element) {
    observed.push(element);
  }
  disconnect() {
    observed = [];
  }
}

const renderPage = () =>
  render(
    <MemoryRouter>
      <nav><a className="btn-primary" href="/support">Support</a></nav>
      <header><a className="btn-primary" href="/contact">Schedule a security assessment</a></header>
      <main><p>A long page.</p></main>
      <footer>Footer</footer>
      <PhoneBar actionLabel="Schedule a security assessment" />
    </MemoryRouter>,
  );

const see = (selector: string, isIntersecting: boolean) =>
  act(() => report([{ target: document.querySelector(selector)!, isIntersecting }]));

// Owner, 2027-01-01: a phone reader was up to twelve screens from a call to
// action. The bar keeps Call and the page's next step in reach on a phone.
describe('PhoneBar', () => {
  beforeEach(() => {
    observed = [];
    vi.stubGlobal('IntersectionObserver', FakeObserver);
  });

  afterEach(() => {
    vi.unstubAllGlobals();
    document.documentElement.style.scrollPaddingBottom = '';
  });

  it('is not in the first render, and watches the page buttons and the footer but not the menu', () => {
    renderPage();

    expect(screen.queryByTestId('phone-bar')).toBeNull();
    expect(observed.map((element) => element.tagName)).toEqual(['A', 'FOOTER']);
    expect(observed[0].closest('header')).not.toBeNull();
  });

  it('shows while no primary button or the footer is on screen, with Call and the page action', () => {
    renderPage();
    see('header a', true);
    expect(screen.queryByTestId('phone-bar')).toBeNull();

    see('header a', false);
    const bar = screen.getByTestId('phone-bar');
    expect(bar).toHaveClass('lg:hidden');
    const [call, action] = [...bar.querySelectorAll('a')];
    expect(call).toHaveAttribute('href', 'tel:5615641846');
    expect(call).toHaveAccessibleName('Call (561) 564-1846');
    expect(action).toHaveAttribute('href', '/contact');
    expect(action.textContent).toBe('Schedule a security assessment');
    for (const link of [call, action]) expect(link).toHaveClass('min-h-[48px]');
    // Focused elements scroll clear of it.
    expect(document.documentElement.style.scrollPaddingBottom).toBe('96px');
  });

  it('leaves when a button or the footer comes back on screen', () => {
    renderPage();
    see('header a', false);
    expect(screen.getByTestId('phone-bar')).toBeInTheDocument();

    see('footer', true);
    expect(screen.queryByTestId('phone-bar')).toBeNull();
    expect(document.documentElement.style.scrollPaddingBottom).toBe('');
  });
});
