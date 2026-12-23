import { act, fireEvent, render, screen, within } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { HeroScene } from './HeroScene';
import { CYCLE_MS, HERO_PILLARS } from './heroPillars';
import { HeroContours } from './HeroContours';
import { ACCENT_LINE, contourLines } from './heroContours';

function stubReducedMotion(reduce: boolean) {
  vi.stubGlobal('matchMedia', (query: string) => ({
    matches: query.includes('prefers-reduced-motion') ? reduce : false,
    media: query,
    addEventListener: vi.fn(),
    removeEventListener: vi.fn(),
  }));
}

function renderScene() {
  return render(
    <MemoryRouter>
      <HeroScene />
    </MemoryRouter>,
  );
}

describe('the homepage hero picture', () => {
  beforeEach(() => {
    vi.useFakeTimers();
    stubReducedMotion(false);
  });

  afterEach(() => {
    vi.useRealTimers();
    vi.unstubAllGlobals();
  });

  it('links security, IT and support to their service pages, in that order', () => {
    renderScene();
    const links = within(screen.getByTestId('hero-scene')).getAllByRole('link');
    expect(links.map((link) => link.getAttribute('href'))).toEqual([
      '/service-category/cybersecurity',
      '/service-category/managed-it-services',
      '/service-category/live-it-support',
    ]);
    expect(links.map((link) => link.querySelector('strong')?.textContent)).toEqual([
      'Cybersecurity',
      'Managed IT',
      'Live IT support',
    ]);
  });

  it('keeps the drawing out of the accessibility tree and adds no heading or chip to the page', () => {
    renderScene();
    const scene = screen.getByTestId('hero-scene');
    expect(screen.getByTestId('hero-diagram')).toHaveAttribute('aria-hidden', 'true');
    expect(scene.querySelectorAll('h1, h2, h3, h4, h5, h6')).toHaveLength(0);
    expect(scene.querySelectorAll('.rounded-full')).toHaveLength(0);
  });

  it('states no figure beyond the site\'s own "24/7"', () => {
    renderScene();
    const text = screen.getByTestId('hero-scene').textContent ?? '';
    expect(text.replace(/24\/7/g, '')).not.toMatch(/\d/);
    for (const pillar of HERO_PILLARS) expect(pillar.detail).not.toMatch(/every endpoint/i);
  });

  it('moves the light on by itself, one part at a time', () => {
    renderScene();
    const scene = screen.getByTestId('hero-scene');
    expect(scene).toHaveAttribute('data-motion', 'on');
    expect(scene).toHaveAttribute('data-active', 'security');
    expect(scene.querySelectorAll('animateMotion').length).toBeGreaterThan(0);

    act(() => { vi.advanceTimersByTime(CYCLE_MS); });
    expect(scene).toHaveAttribute('data-active', 'it');
    act(() => { vi.advanceTimersByTime(CYCLE_MS); });
    expect(scene).toHaveAttribute('data-active', 'support');
    act(() => { vi.advanceTimersByTime(CYCLE_MS); });
    expect(scene).toHaveAttribute('data-active', 'security');
  });

  it('lights the part a reader points at or tabs to, and holds it there', () => {
    renderScene();
    const scene = screen.getByTestId('hero-scene');
    const support = screen.getByRole('link', { name: /Live IT support/ });

    fireEvent.focus(support);
    expect(scene).toHaveAttribute('data-active', 'support');
    expect(support).toHaveAttribute('data-active', 'true');
    expect(scene.querySelector('path.nw-hero-link[data-pillar="support"]')).toHaveAttribute('data-active', 'true');
    act(() => { vi.advanceTimersByTime(CYCLE_MS * 3); });
    expect(scene).toHaveAttribute('data-active', 'support');

    fireEvent.blur(support);
    act(() => { vi.advanceTimersByTime(CYCLE_MS); });
    expect(scene).toHaveAttribute('data-active', 'security');

    fireEvent.mouseEnter(screen.getByRole('link', { name: /Managed IT/ }));
    expect(scene).toHaveAttribute('data-active', 'it');
  });

  it('holds still for a reader who asks for reduced motion', () => {
    stubReducedMotion(true);
    renderScene();
    const scene = screen.getByTestId('hero-scene');
    expect(scene).toHaveAttribute('data-motion', 'off');
    expect(scene.querySelectorAll('animateMotion')).toHaveLength(0);
    expect(scene.querySelectorAll('.nw-hero-ping')).toHaveLength(0);
    act(() => { vi.advanceTimersByTime(CYCLE_MS * 2); });
    expect(scene).toHaveAttribute('data-active', 'security');
  });
});

describe('the hero contours', () => {
  it('draws the same sixteen lines every time, one of them green', () => {
    const lines = contourLines();
    expect(lines).toHaveLength(16);
    expect(contourLines()).toEqual(lines);
    expect(lines.filter((line) => line.tone === 'green')).toEqual([lines[ACCENT_LINE]]);
    for (const line of lines) expect(line.d).toMatch(/^M -?\d/);
  });

  it('drifts only when motion is allowed', () => {
    const { rerender } = render(<HeroContours motion={false} />);
    expect(screen.getByTestId('hero-contours')).toHaveAttribute('data-motion', 'off');
    rerender(<HeroContours motion />);
    expect(screen.getByTestId('hero-contours')).toHaveAttribute('data-motion', 'on');
  });
});
