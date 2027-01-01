import { readFileSync } from 'node:fs';
import path from 'node:path';
import { fireEvent, render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import Hero from './Hero';

const { navigate, reducedMotion } = vi.hoisted(() => ({
  navigate: vi.fn(),
  reducedMotion: vi.fn(),
}));

vi.mock('framer-motion', async (importOriginal) => {
  const actual = await importOriginal<typeof import('framer-motion')>();
  return { ...actual, useReducedMotion: reducedMotion };
});

vi.mock('react-router-dom', async (importOriginal) => {
  const actual = await importOriginal<typeof import('react-router-dom')>();
  return { ...actual, useNavigate: () => navigate };
});

vi.mock('../lib/useContent', () => ({ useContent: vi.fn() }));

const { useContent } = await import('../lib/useContent');

function renderHero() {
  return render(
    <MemoryRouter>
      <Hero />
    </MemoryRouter>,
  );
}

describe('Hero', () => {
  beforeEach(() => {
    navigate.mockReset();
    reducedMotion.mockReturnValue(false);
    vi.mocked(useContent).mockReturnValue({});
  });

  it('preserves the default content, navigation, statistics, and hero structure', () => {
    renderHero();

    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('Technology that keeps business moving.');
    const primary = screen.getByRole('button', { name: 'Request an assessment' });
    const secondary = screen.getByRole('button', { name: 'Get support' });
    expect(primary).toBeInTheDocument();
    expect(secondary).toBeInTheDocument();
    expect(screen.getByText('24/7')).toBeInTheDocument();
    expect(screen.getByText('Service and monitoring')).toBeInTheDocument();
    expect(screen.getByText('Local')).toBeInTheDocument();
    expect(screen.getByText('Flat-rate')).toBeInTheDocument();

    // Owner, 2026-12-26: the three stats are centred on phones, left-aligned from sm up.
    const stats = screen.getByTestId('hero-stats');
    expect(stats).toHaveClass('justify-center', 'sm:justify-start');
    expect(stats.children).toHaveLength(3);
    for (const stat of Array.from(stats.children)) expect(stat).toHaveClass('text-center', 'sm:text-left');

    const section = screen.getByRole('heading', { level: 1 }).closest('section');
    // svh, not vh: the hero does not jump when a phone browser's toolbar shows or hides (2026-12-31).
    expect(section).toHaveClass('min-h-[640px]', 'pb-16', 'pt-28', 'sm:min-h-[82svh]', 'sm:pb-20', 'sm:pt-32');

    fireEvent.click(primary);
    fireEvent.click(secondary);
    expect(navigate).toHaveBeenNthCalledWith(1, '/contact');
    expect(navigate).toHaveBeenNthCalledWith(2, '/support');
  });

  it('layers the drifting contours, the veil, and the copy beside the interactive picture', () => {
    renderHero();

    const contours = screen.getByTestId('hero-contours');
    const veil = screen.getByTestId('hero-readability-veil');
    const section = screen.getByRole('heading', { level: 1 }).closest('section');
    if (!section) throw new Error('Hero section was not rendered');

    expect(section.children).toHaveLength(3);
    expect(section.children[0]).toBe(contours);
    expect(section.children[1]).toBe(veil);
    expect(section.children[2]).toHaveClass('relative', 'z-10', 'grid');

    expect(contours).toHaveAttribute('aria-hidden', 'true');
    expect(contours).toHaveClass('pointer-events-none', 'absolute', 'inset-0');
    expect(contours.querySelectorAll('path.nw-hero-contour')).toHaveLength(16);
    expect(veil).toHaveAttribute('aria-hidden', 'true');
    expect(veil).toHaveClass('pointer-events-none', 'absolute', 'inset-0');

    // The copy first, then the picture, in reading order.
    const grid = section.children[2];
    expect(grid.children).toHaveLength(2);
    expect(grid.children[0]).toContainElement(screen.getByRole('heading', { level: 1 }));
    expect(grid.children[1]).toContainElement(screen.getByTestId('hero-scene'));
  });

  it('shows no label above the headline, not even a badge stored in the CMS', () => {
    vi.mocked(useContent).mockReturnValue({ badge: '24/7 IT Support — Always On, Always Ready' });
    const { container } = renderHero();
    expect(screen.queryByText('24/7 IT Support — Always On, Always Ready')).not.toBeInTheDocument();
    expect(container.textContent).not.toMatch(/Fort Lauderdale, Florida/);
    const copy = screen.getByRole('heading', { level: 1 }).closest('.text-left');
    expect(copy?.firstElementChild).toContainElement(screen.getByRole('heading', { level: 1 }));
  });

  it('loads no video: the stock clips are gone from the hero', () => {
    const { container } = renderHero();
    expect(container.querySelector('video')).toBeNull();
    expect(container.innerHTML).not.toMatch(/pexels/i);
  });

  it('uses the CMS secondary action to scroll to services or navigate there when unavailable', () => {
    vi.mocked(useContent).mockReturnValue({ cta_secondary: 'Explore services' });
    const services = document.createElement('div');
    const scrollIntoView = vi.fn();
    services.id = 'services';
    Object.defineProperty(services, 'scrollIntoView', { value: scrollIntoView });
    document.body.append(services);
    const firstRender = renderHero();

    fireEvent.click(screen.getByRole('button', { name: 'Explore services' }));
    expect(scrollIntoView).toHaveBeenCalledWith({ behavior: 'smooth' });
    expect(navigate).not.toHaveBeenCalled();

    firstRender.unmount();
    services.remove();
    renderHero();
    fireEvent.click(screen.getByRole('button', { name: 'Explore services' }));
    expect(navigate).toHaveBeenCalledWith('/services');
  });

  it('calls the CMS phone from the secondary button, as its "Call Us Now" label says', () => {
    vi.mocked(useContent).mockReturnValue({ cta_secondary: 'Call Us Now', phone: '+15615641846' });
    renderHero();

    expect(screen.getByRole('link', { name: 'Call Us Now' })).toHaveAttribute('href', 'tel:+15615641846');
    expect(screen.queryByRole('button', { name: 'Call Us Now' })).not.toBeInTheDocument();
  });

  it('joins a second headline part that opens with punctuation without a space before it', () => {
    vi.mocked(useContent).mockReturnValue({
      headline_part1: 'When technology',
      headline_accent: 'matters most',
      headline_part2: ", make sure it's in the",
      headline_accent2: 'right hands.',
    });
    renderHero();

    expect(screen.getByRole('heading', { level: 1 }).textContent).toBe("When technology matters most, make sure it's in the right hands.");
  });

  it('renders custom CMS statistics', () => {
    vi.mocked(useContent).mockReturnValue({
      stats: '[{"value":"99.9%","label":"Uptime"},{"value":"15 min","label":"Response time"}]',
    });
    renderHero();

    expect(screen.getByText('99.9%')).toBeInTheDocument();
    expect(screen.getByText('Uptime')).toBeInTheDocument();
    expect(screen.getByText('15 min')).toBeInTheDocument();
    expect(screen.getByText('Response time')).toBeInTheDocument();
    expect(screen.queryByText('Service and monitoring')).not.toBeInTheDocument();
  });

  it('preserves default statistics when CMS statistics are malformed', () => {
    vi.mocked(useContent).mockReturnValue({ stats: 'not valid JSON' });
    renderHero();

    expect(screen.getByText('24/7')).toBeInTheDocument();
    expect(screen.getByText('Service and monitoring')).toBeInTheDocument();
    expect(screen.getByText('Local')).toBeInTheDocument();
    expect(screen.getByText('Flat-rate')).toBeInTheDocument();
  });

  // Owner, 2026-12-29: "change the Local stat to South Florida team". The code
  // default and the CMS row (migration 20261229120000) say the same.
  it('labels the Local stat "South Florida team", in the code default and in the CMS row the migration writes', () => {
    renderHero();
    expect(screen.getByText('South Florida team')).toBeInTheDocument();
    expect(screen.getByTestId('hero-stats').textContent).not.toMatch(/Fort Lauderdale/i);

    const migration = readFileSync(
      path.resolve(__dirname, '../../supabase/migrations/20261229120000_hero_stats_south_florida_team.sql'),
      'utf8',
    );
    const written = migration.match(/\$t\$(.*?)\$t\$/)?.[1] ?? '';
    expect(JSON.parse(written)).toEqual([
      { value: '24/7', label: 'Service and monitoring' },
      { value: 'Local', label: 'South Florida team' },
      { value: 'Flat-rate', label: 'Per-device pricing' },
    ]);
  });
});
