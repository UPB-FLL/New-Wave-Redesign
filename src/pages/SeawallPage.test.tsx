// Seawall, the managed security platform, sits under Cybersecurity: its page
// lists every feature, its trail runs Services › Cybersecurity › Seawall, and
// the Services menu, the footer and the Cybersecurity page all lead to it.

import { render, screen, within } from '@testing-library/react';
import { readdirSync, readFileSync } from 'node:fs';
import path from 'node:path';
import { MemoryRouter } from 'react-router-dom';
import { describe, expect, it, vi } from 'vitest';
import Footer from '../components/Footer';
import Navbar from '../components/Navbar';
import { SEAWALL_RATE, seawallOptionSentence, seawallPrice } from '../lib/publishedRates';
import { IT_PAGE_META } from '../lib/routeMeta';
import CybersecurityServicePage from './CybersecurityServicePage';
import ITSupportFortLauderdalePage from './ITSupportFortLauderdalePage';
import ManagedITFortLauderdalePage from './ManagedITFortLauderdalePage';
import ManagedITMiamiPage from './ManagedITMiamiPage';
import ManagedITServicePage from './ManagedITServicePage';
import SeawallPage from './SeawallPage';
import { SEAWALL_FEATURES } from './seawallFeatures';

const PATH = '/service-category/cybersecurity/seawall';

vi.mock('../lib/usePageMeta', () => ({ usePageMeta: () => undefined }));
vi.mock('../lib/useContent', () => ({ useContent: () => ({}), useContentWithStatus: () => ({ content: {}, loaded: true }) }));

const at = (ui: JSX.Element, path = '/') => render(<MemoryRouter initialEntries={[path]}>{ui}</MemoryRouter>);

describe('Seawall page', () => {
  it('lists every feature under its group', () => {
    at(<SeawallPage />, PATH);
    expect(screen.getByRole('heading', { level: 1 }).textContent).toBe('Seawall managed security platform');
    const features = screen.getByRole('heading', { level: 2, name: 'Seawall features' }).closest('section') as HTMLElement;
    expect(SEAWALL_FEATURES).toHaveLength(6);
    for (const group of SEAWALL_FEATURES) {
      const card = within(features).getByRole('heading', { level: 3, name: group.title }).closest('article') as HTMLElement;
      expect(card.textContent).toContain(group.description);
      for (const item of group.items ?? []) expect(within(card).getByText(item)).toBeTruthy();
    }
  });

  it('sits under Services and Cybersecurity in its trail', () => {
    expect(IT_PAGE_META[PATH].breadcrumbs).toEqual([
      { name: 'Services', path: '/services' },
      { name: 'Cybersecurity', path: '/service-category/cybersecurity' },
      { name: 'Seawall', path: PATH },
    ]);
    // The service pages it nests under keep their own trail.
    expect(IT_PAGE_META['/service-category/cybersecurity'].breadcrumbs).toEqual([
      { name: 'Services', path: '/services' },
      { name: 'Cybersecurity', path: '/service-category/cybersecurity' },
    ]);
  });

  it('is linked from the Cybersecurity page, the footer and the Services menu', async () => {
    const cyber = at(<CybersecurityServicePage />, '/service-category/cybersecurity');
    expect(cyber.container.querySelector(`main a[href="${PATH}"]`)).not.toBeNull();
    cyber.unmount();

    const footer = at(<Footer />);
    expect(footer.container.querySelector(`a[href="${PATH}"]`)?.textContent).toBe('Seawall Security Platform');
    footer.unmount();

    at(<Navbar />);
    screen.getAllByRole('button').find((button) => /services/i.test(button.textContent ?? ''))?.click();
    const link = await screen.findByRole('link', { name: 'Seawall Security Platform' });
    expect(link.getAttribute('href')).toBe(PATH);
  });
});

// Owner, 2026-12-21: Seawall is an option, not on every endpoint, and managed
// EDR and the 24/7 SOC are an optional package at the price in the owner's
// current managed services agreement (SEAWALL_RATE).
describe('Seawall as an optional package', () => {
  const SRC = path.resolve(__dirname, '..');
  const SKIP = ['admin', 'divisions', 'groundswell', 'test'];
  const files = (dir: string): string[] =>
    readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
      const full = path.join(dir, entry.name);
      if (entry.isDirectory()) return SKIP.includes(entry.name) ? [] : files(full);
      return /\.tsx?$/.test(entry.name) && !/\.test\.tsx?$/.test(entry.name) ? [full] : [];
    });
  const sources = files(SRC).map((file) => [path.relative(SRC, file), readFileSync(file, 'utf8')] as const);

  it('is never described as on every endpoint', () => {
    expect(sources.length).toBeGreaterThan(50);
    for (const [file, text] of sources) {
      expect(text, file).not.toMatch(/(?:EDR|SOC|detection and response|Seawall)[^.'"`]{0,40}\bevery (?:endpoint|computer|device)\b|\bevery endpoint\b/i);
    }
  });

  it('takes its price from SEAWALL_RATE wherever a page states it', () => {
    expect(seawallPrice()).toBe('$40 per endpoint per month');
    const literal = new RegExp(`\\$${SEAWALL_RATE.dollars}\\b`);
    for (const [file, text] of sources) {
      if (file === path.join('lib', 'publishedRates.ts')) continue;
      expect(text, file).not.toMatch(literal);
    }
  });

  it('states the price and that it is optional on its page, in its FAQ and in its description', () => {
    at(<SeawallPage />, PATH);
    const main = document.querySelector('main') as HTMLElement;
    expect(main.textContent).toContain(`Optional package, ${seawallPrice()}`);
    expect(main.textContent).toContain(`Seawall is ${seawallPrice()}, an optional package added to a New Wave IT managed IT plan.`);
    expect(main.textContent).not.toMatch(/does not publish one price for Seawall/);
    expect(IT_PAGE_META[PATH].description).toContain(`$${SEAWALL_RATE.dollars} per endpoint`);
    expect((IT_PAGE_META[PATH].description ?? '').length).toBeLessThanOrEqual(160);
  });

  // The home page's card is pinned in HomeOriginalSections.test.tsx, which stubs what its animation needs.
  it('is offered, priced, on the Cybersecurity page and the managed IT pages', () => {
    const cyber = at(<CybersecurityServicePage />, '/service-category/cybersecurity');
    expect(cyber.container.textContent).toContain(`a client adds them with Seawall, New Wave IT's managed security platform, at ${seawallPrice()}`);
    expect(cyber.container.textContent).toContain('24/7 SOC monitoring with Seawall (optional)');
    cyber.unmount();
    const managed: [() => JSX.Element, string][] = [
      [ManagedITServicePage, '/service-category/managed-it-services'],
      [ManagedITFortLauderdalePage, '/managed-it-services-fort-lauderdale'],
      [ManagedITMiamiPage, '/managed-it-services-miami'],
      [ITSupportFortLauderdalePage, '/it-support-fort-lauderdale'],
    ];
    for (const [Page, route] of managed) {
      const page = at(<Page />, route);
      expect(page.container.textContent, route).toContain(seawallOptionSentence());
      page.unmount();
    }
  });
});
