// Seawall, the managed security platform, sits under Cybersecurity: its page
// lists every feature, its trail runs Services › Cybersecurity › Seawall, and
// the Services menu, the footer and the Cybersecurity page all lead to it.

import { render, screen, within } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { describe, expect, it, vi } from 'vitest';
import Footer from '../components/Footer';
import Navbar from '../components/Navbar';
import { IT_PAGE_META } from '../lib/routeMeta';
import CybersecurityServicePage from './CybersecurityServicePage';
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
