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

  // The app draws one bar for every selling page, so the bar reads the page's own button.
  describe('without a label of its own', () => {
    const renderWith = (header: JSX.Element) =>
      render(
        <MemoryRouter>
          <nav><a className="btn-primary" href="/support">Support</a></nav>
          {header}
          <footer>Footer</footer>
          <PhoneBar />
        </MemoryRouter>,
      );
    const action = () => screen.getByTestId('phone-bar').querySelectorAll('a')[1];

    it("says what the header's button says and goes where it goes", () => {
      renderWith(<header><a className="btn-primary" href="/contact">Get a free IT assessment</a><a className="btn-ghost-dark" href="/pricing">See pricing</a></header>);
      see('header a', false);

      expect(action().textContent).toBe('Get a free IT assessment');
      expect(action()).toHaveAttribute('href', '/contact');
    });

    it('follows a button that jumps down its own page', () => {
      renderWith(<header><a className="btn-primary" href="#estimate">Build your estimate</a></header>);
      see('header a', false);

      expect(action().textContent).toBe('Build your estimate');
      expect(action()).toHaveAttribute('href', '#estimate');
    });

    it("reads the homepage hero's button, which is not a link, and sends it to the contact page", () => {
      renderWith(<section id="hero"><button type="button" className="btn-primary">Request an assessment</button></section>);
      see('#hero button', false);

      expect(action().textContent).toBe('Request an assessment');
      expect(action()).toHaveAttribute('href', '/contact');
    });

    it('reads the label as it appears, so a CMS label that arrived late is the one shown', () => {
      renderWith(<header><a className="btn-primary" href="/contact">Request an assessment</a></header>);
      document.querySelector('header a')!.textContent = 'Schedule a Free Assessment';
      see('header a', false);

      expect(action().textContent).toBe('Schedule a Free Assessment');
    });

    it('falls back to the assessment when a page has no header button', () => {
      renderWith(<header><h1>About</h1></header>);
      see('footer', false);

      expect(action().textContent).toBe('Request an assessment');
      expect(action()).toHaveAttribute('href', '/contact');
    });
  });
});
