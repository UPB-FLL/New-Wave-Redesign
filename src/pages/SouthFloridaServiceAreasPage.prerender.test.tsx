// @vitest-environment node
// What a crawler reads on the South Florida page: the office, the three
// counties with their local pages, the services, and no line about where New
// Wave IT has no office (owner, 2026-12-23).

import { describe, expect, it } from 'vitest';
import { renderItPage } from '../lib/prerenderBody';
import { PUBLISHED_RATES, usd } from '../lib/publishedRates';

const PATH = '/managed-it-services-south-florida';
const { bodyHtml: html, jsonLd } = renderItPage(PATH);
const main = html.slice(html.indexOf('<main'), html.indexOf('</main>'));
const text = main.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ');

describe('the South Florida page', () => {
  it('lists the office and never says where there is none', () => {
    expect(text).toContain('710 NW 5th Ave, Suite 1072 Fort Lauderdale, FL 33311');
    expect(text).toContain('Monday to Friday, 8am to 6pm');
    expect(main).toContain('https://www.google.com/maps/dir/?api=1&amp;destination=710%20NW%205th%20Ave');
    const everything = `${html} ${JSON.stringify(jsonLd)}`;
    expect(everything).not.toMatch(/\bno (?:other |second |branch )?office|not have an office|without an office/i);
  });

  it('lists each county with its cities and local pages', () => {
    for (const place of ['Broward County', 'Miami-Dade County', 'Palm Beach County', 'Hollywood', 'Doral', 'Boca Raton', 'Jupiter']) expect(text).toContain(place);
    for (const href of ['/it-support-fort-lauderdale', '/managed-it-services-fort-lauderdale', '/managed-it-services-miami', '/it-support-boca-raton', '/managed-it-services-west-palm-beach']) {
      expect(main).toContain(`href="${href}"`);
    }
  });

  it('links the six services and states the published rates', () => {
    for (const slug of ['managed-it-services', 'live-it-support', 'cybersecurity', 'cloud-solutions', 'network-infrastructure', 'it-repair-upgrades']) {
      expect(main).toContain(`href="/service-category/${slug}"`);
      // Owner, 2027-01-01: the underline takes the link's own colour (navy here), not Signal Cyan (2.08:1 on a light band).
      const link = main.match(new RegExp(`<a[^>]*href="/service-category/${slug}"[^>]*>`))?.[0] ?? '';
      expect(link).toMatch(/class="nw-link text-\[var\(--nw-current-navy\)\]/);
      expect(link).not.toContain('signal-cyan');
    }
    for (const key of ['computer', 'user', 'server', 'location'] as const) expect(text).toContain(usd(PUBLISHED_RATES[key].dollars));
  });

  it('uses the searched phrases in its headings', () => {
    const headings = [...html.matchAll(/<h[12][^>]*>(.*?)<\/h[12]>/g)].map((match) => match[1]);
    for (const phrase of ['Managed IT services and IT support in South Florida', 'IT services for South Florida businesses', 'managed service provider', 'What do managed IT services cost in South Florida?']) {
      expect(headings.some((heading) => heading.includes(phrase)), phrase).toBe(true);
    }
  });
});
