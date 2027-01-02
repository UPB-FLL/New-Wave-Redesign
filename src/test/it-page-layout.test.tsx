// Every New Wave IT page opens with the same header and titles its sections the
// same way: one H1 in the page header, a breadcrumb that names the page as its
// BreadcrumbList does, no label above a title, headings in order, and no title
// that repeats itself. Pages are rendered at their real App.tsx routes.

import { render, waitFor } from '@testing-library/react';
import { readFileSync } from 'node:fs';
import path from 'node:path';
import type { ComponentType } from 'react';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import { afterAll, beforeAll, describe, expect, it, vi } from 'vitest';
import { OFFICE_ADDRESS } from '../lib/companyFacts';
import { PUBLISHED_RATES, usd } from '../lib/publishedRates';
import { prerenderedItRoutes } from '../lib/routeMeta';

const cms: Record<string, Record<string, string>> = {};
vi.mock('../lib/usePageMeta', () => ({ usePageMeta: () => undefined }));
vi.mock('../lib/useContent', () => ({
  useContent: (section: string) => cms[section] ?? {},
  useContentWithStatus: (section: string) => ({ content: cms[section] ?? {}, loaded: true }),
}));
vi.mock('../components/Navbar', () => ({ default: () => null }));
vi.mock('../components/Footer', () => ({ default: () => null }));

beforeAll(() => {
  vi.stubGlobal('IntersectionObserver', class { observe() {} unobserve() {} disconnect() {} });
  vi.stubGlobal('ResizeObserver', class { observe() {} unobserve() {} disconnect() {} });
  vi.stubGlobal('matchMedia', (query: string) => ({ matches: false, media: query, addEventListener() {}, removeEventListener() {}, addListener() {}, removeListener() {} }));
  vi.stubGlobal('fetch', vi.fn(async () => new Response('{}', { status: 200 })));
  vi.spyOn(console, 'error').mockImplementation(() => {});
});
afterAll(() => vi.unstubAllGlobals());

const app = readFileSync(path.resolve(__dirname, '../App.tsx'), 'utf8');
const imports = new Map([...app.matchAll(/import (\w+) from '\.\/pages\/(\w+)';/g)].map(([, name, file]) => [name, file]));
const routeElements = new Map([...app.matchAll(/<Route path="([^"]+)" element=\{<(\w+) \/>\} \/>/g)].map(([, routePath, name]) => [routePath, name]));

async function renderRoute(routePath: string, pattern = routePath) {
  const file = imports.get(routeElements.get(pattern) ?? '');
  if (!file) throw new Error(`No <Route> in App.tsx renders ${routePath}`);
  const Page = ((await import(`../pages/${file}.tsx`)) as { default: ComponentType }).default;
  return render(
    <MemoryRouter initialEntries={[routePath]}>
      <Routes>
        <Route path={pattern} element={<Page />} />
      </Routes>
    </MemoryRouter>,
  );
}

/** A run of two or more words said twice in a row: "trusted IT partner trusted IT partner". */
const REPEATED_PHRASE = /\b([\w'’&-]+(?:\s+[\w'’&-]+)+)\s+\1\b/i;

function expectStandardLayout(container: HTMLElement) {
  const h1s = container.querySelectorAll('h1');
  expect(h1s).toHaveLength(1);
  expect(h1s[0].closest('header'), 'the H1 sits in the page header').not.toBeNull();

  // No label above a title: the breadcrumb and the title say it once.
  expect(container.querySelectorAll('.nw-kicker')).toHaveLength(0);
  expect(container.innerHTML).not.toMatch(/Staatliches/);

  const headings = [...container.querySelectorAll('h1, h2, h3, h4, h5, h6')];
  headings.forEach((heading, index) => {
    if (index === 0) return;
    const level = Number(heading.tagName[1]);
    const previous = Number(headings[index - 1].tagName[1]);
    expect(level, `"${heading.textContent}" follows an h${previous}`).toBeLessThanOrEqual(previous + 1);
    expect(heading.textContent ?? '').not.toMatch(REPEATED_PHRASE);
  });

  // Chips: a rounded-full element holding words. Numbered steps hold digits.
  const chips = [...container.querySelectorAll('.rounded-full')].filter((element) => /[A-Za-z]/.test(element.textContent ?? ''));
  expect(chips.map((chip) => chip.textContent)).toEqual([]);
}

/**
 * A group of boxed cards: three or more siblings that are each a rounded box
 * with a border or a surface. Owner, 2027-01-01 ("Option a"): these groups are
 * ledgers now (rows under hairlines, brand/Ledger.tsx).
 */
function boxedCardGroups(container: HTMLElement): string[] {
  const isBox = (element: Element) => {
    const classes = element.getAttribute('class') ?? '';
    return /\brounded-(?:md|lg|xl|2xl)\b/.test(classes) && /(?:^|\s)(?:border|border-l-4|nw-surface|nw-panel-dark|nw-panel-muted)(?:\s|$)/.test(classes);
  };
  return [...container.querySelectorAll('main *, section *')]
    // The contact block's ways to reach us stay boxes; it is shared with the Social Engineering pages.
    .filter((parent) => !parent.closest('#contact'))
    .filter((parent) => [...parent.children].filter(isBox).length >= 3)
    .map((parent) => `${parent.tagName.toLowerCase()}.${(parent.getAttribute('class') ?? '').slice(0, 60)}`);
}

/**
 * /codenest is a standalone product page with its own look (no site chrome);
 * its tiles stay. The homepage is not in this list of routes: its dark panels
 * and the service bento are the owner's own asks.
 */
const KEEPS_BOXES = ['/codenest'];

const routes = prerenderedItRoutes().filter((route) => route.path !== '/groundswell');

/** The local landing pages and the service-area hub. */
const LOCAL_PATHS = [
  '/it-support-fort-lauderdale',
  '/managed-it-services-fort-lauderdale',
  '/managed-it-services-miami',
  '/it-support-boca-raton',
  '/managed-it-services-west-palm-beach',
  '/managed-it-services-south-florida',
];
/** The place a local page's path names. */
const LOCAL_PATH_PARTS = ['-fort-lauderdale', '-miami', '-boca-raton', '-west-palm-beach', '-south-florida'];
/** Every page that must link back to /services: the service categories and the local pages. */
const servicesLinkPaths = routes
  .map((route) => route.path)
  .filter((routePath) => ['/service-category/', ...LOCAL_PATH_PARTS].some((part) => routePath.includes(part)));

describe('New Wave IT page layout', () => {
  it.each(routes.map((route) => [route.path, route] as const))('%s', async (routePath, route) => {
    const pattern = routeElements.has(routePath) ? routePath : '/l/:slug';
    const { container } = await renderRoute(routePath, pattern);
    await waitFor(() => expect(container.querySelector('h1')).not.toBeNull());

    expectStandardLayout(container);
    if (!KEEPS_BOXES.includes(routePath)) expect(boxedCardGroups(container), 'groups of boxed cards').toEqual([]);
    // One moving picture a page at most (the hero's on the homepage, the service picture on a service page).
    expect(container.querySelectorAll('[data-testid="hero-scene"], [data-testid="service-scene"]').length, 'moving pictures').toBeLessThanOrEqual(1);
    // Owner, 2027-01-01: "these all seem too wordy", then "Build option A". On the service and
    // city pages no paragraph runs to 45 words: a long answer is a Brief (a sentence that answers,
    // then points, labelled facts or the rate list). The six rates are a list, shown once a page.
    if (SCANNABLE.has(routePath)) {
      const paragraphs = [...container.querySelectorAll('main p')].map((paragraph) => paragraph.textContent?.trim() ?? '');
      expect(paragraphs.filter((text) => text.split(/\s+/).length >= 45), 'paragraphs of 45 words or more').toEqual([]);
      expect(container.querySelectorAll('main [data-brief]').length, 'briefs').toBeGreaterThanOrEqual(5);
      expect(container.querySelectorAll('main [data-testid="rate-list"]').length, 'rate lists').toBeLessThanOrEqual(1);
      // Every answer is set the same way, under its question and in the open.
      const answers = [...container.querySelectorAll('main .nw-measure > div')].filter((block) => block.querySelector(':scope > h3'));
      expect(answers.length, 'questions').toBeGreaterThanOrEqual(2);
      for (const answer of answers) expect(answer.querySelector(':scope > [data-brief]'), answer.querySelector('h3')?.textContent ?? '').not.toBeNull();
      expect(container.querySelector('main details')).toBeNull();
      // The rate list is the one place a page states the six rates: no sentence of them, no price cards.
      expect(container.querySelector('main')?.textContent).not.toMatch(/published monthly rates are \$\d/);
      expect([...container.querySelectorAll('main h3')].filter((heading) => /^\$\d/.test(heading.textContent ?? ''))).toEqual([]);

      // Owner, 2027-01-02: "Cut the repeated facts so the pages get shorter" ("Balanced"). A fact
      // has one place on a page. A question is not asked when a section already answers it under
      // its own heading, and an answer is one or two sentences, not the section above it again.
      const main = container.querySelector('main') as HTMLElement;
      const plain = (text: string) => text.toLowerCase().replace(/[^a-z0-9 ]/g, '').replace(/\s+/g, ' ').trim();
      const sectionTitles = [...main.querySelectorAll('h2')].map((heading) => plain(heading.textContent ?? ''));
      const questions = answers.map((answer) => answer.querySelector(':scope > h3')?.textContent ?? '');
      expect(questions.filter((question) => sectionTitles.includes(plain(question))), 'questions that repeat a section heading').toEqual([]);
      // An answer says it and stops: none sends the reader back up the page for the rates.
      expect(main.textContent).not.toMatch(/All six rates are under/);
      const tooLong = answers
        .filter((answer) => !answer.querySelector('[data-testid="rate-list"]'))
        .map((answer) => [answer.querySelector(':scope > h3')?.textContent, (answer.querySelector(':scope > [data-brief]')?.textContent ?? '').trim().split(/\s+/).length] as const)
        .filter(([, count]) => count > 60);
      expect(tooLong, 'answers of more than 60 words').toEqual([]);
      // The office's address is stated once (its row), not again in a section and a question.
      expect((main.textContent ?? '').split(OFFICE_ADDRESS).length - 1, 'times the address is stated').toBeLessThanOrEqual(1);
      // A published rate is named once: in the rate list where the page has one (and nowhere else),
      // or in the one answer that states it (cloud's licensing rates, network's monitoring rate).
      const outsideList = main.cloneNode(true) as HTMLElement;
      outsideList.querySelectorAll('[data-testid="rate-list"]').forEach((node) => node.remove());
      const hasList = main.querySelector('[data-testid="rate-list"]') !== null;
      for (const { dollars } of Object.values(PUBLISHED_RATES)) {
        const figure = new RegExp(`\\${usd(dollars)}(?![\\d,])`, 'g');
        const named = (outsideList.textContent ?? '').match(figure)?.length ?? 0;
        expect(named, `${usd(dollars)} named outside the rate list`).toBeLessThanOrEqual(hasList ? 0 : 1);
      }
    }
    // Owner, 2027-01-01: "Match the wording". A page has one next step, and every button that takes a
    // reader to the contact page says it in the header button's words: the card beside the overview,
    // the strip, the block beside the questions and the closing band. The homepage is left out: its
    // hero and its Why Us button are two CMS labels, which say the same since migration
    // 20270101130000 (WhyUs.test.tsx holds that row to the hero's words).
    const headerButton = container.querySelector('header a.btn-primary[href="/contact"]');
    if (headerButton && routePath !== '/') {
      const others = [...container.querySelectorAll('a.btn-primary[href="/contact"]')].filter((button) => !button.closest('nav'));
      expect([...new Set(others.map((button) => button.textContent?.trim()))], 'wording of the buttons to /contact').toEqual([headerButton.textContent?.trim()]);
    }
    // A call-to-action strip never adds a heading, and is marked so snippets and llms-full.txt leave it out.
    for (const strip of container.querySelectorAll('[data-testid="cta-strip"]')) {
      expect(strip.querySelector('h1, h2, h3, h4, h5, h6'), 'heading in a strip').toBeNull();
      expect(strip.hasAttribute('data-nosnippet'), 'strip marked nosnippet').toBe(true);
    }
    // Owner, 2027-01-01 ("Option A"): no arrow follows link or button text.
    const arrows = [...container.querySelectorAll('a svg[class*="lucide-arrow"], button svg[class*="lucide-arrow"]')];
    expect(arrows.map((arrow) => arrow.closest('a, button')?.textContent?.trim().slice(0, 40)), 'arrows after link or button text').toEqual([]);
    const trail = container.querySelector('nav[aria-label="Breadcrumb"]');
    expect(trail, 'breadcrumb').not.toBeNull();
    const crumbs = route.meta.breadcrumbs ?? [];
    expect(trail?.querySelector('[aria-current="page"]')?.textContent).toBe(crumbs[crumbs.length - 1]?.name);
  });

  it.each([
    ['/this-page-does-not-exist', '*'],
    ['/service/network-security', '/service/:slug'],
    ['/threat/ransomware', '/threat/:slug'],
  ])('%s', async (routePath, pattern) => {
    const { container } = await renderRoute(routePath, pattern);
    expectStandardLayout(container);
  });

  // Owner, 2027-01-01: "a ton of text, and no moving images or true design engineering to draw the
  // eyes and engage customers with a CTA", then "merge then continue": the pieces of the service
  // pages go onto the rest. A page opens with one moving picture that names three of its own parts,
  // and a long page repeats its header's button once, mid-page, in the same words.
  const GUIDES = ['cloud-solutions', 'cybersecurity', 'it-repair', 'it-support', 'managed-it', 'network-infrastructure'].map((slug) => `/l/${slug}-guide`);
  // The pages whose long paragraphs became Briefs (owner, 2027-01-01, "Build option A").
const SCANNABLE = new Set([
  '/service-category/managed-it-services',
  '/service-category/live-it-support',
  '/service-category/cybersecurity',
  '/service-category/cybersecurity/seawall',
  '/service-category/cloud-solutions',
  '/service-category/network-infrastructure',
  '/service-category/it-repair-upgrades',
  '/it-support-fort-lauderdale',
  '/managed-it-services-fort-lauderdale',
  '/managed-it-services-miami',
  '/it-support-boca-raton',
  '/managed-it-services-west-palm-beach',
]);

const WITH_STRIP = ['/cybersecurity', '/managed-it-services-south-florida', '/service-category/cybersecurity', '/service-category/cybersecurity/seawall', '/managed-it-services-miami', ...GUIDES];
  const WITH_PICTURE = [...WITH_STRIP, '/services'];

  it.each(WITH_PICTURE.map((routePath) => [routePath]))('%s opens with one picture of three of its own parts', async (routePath) => {
    const pattern = routePath.startsWith('/l/') ? '/l/:slug' : routePath;
    const { container } = await renderRoute(routePath, pattern);
    const scenes = container.querySelectorAll('[data-testid="service-scene"]');

    expect(scenes).toHaveLength(1);
    expect(scenes[0].closest('header')).not.toBeNull();
    expect(scenes[0]).toHaveAttribute('aria-hidden', 'true');
    const labels = [...scenes[0].querySelectorAll('.nw-service-parts li')].map((item) => item.textContent ?? '');
    expect(labels).toHaveLength(3);
    // Each name is the page's own: it is a heading or a link somewhere below the header.
    const named = [...container.querySelectorAll('main h2, main h3, main h4, main a, section h2, section h3')].map((element) => element.textContent?.trim());
    for (const label of labels) expect(named, `"${label}" on ${routePath}`).toContain(label);
  });

  it.each(WITH_STRIP.map((routePath) => [routePath]))('%s repeats its header button once, mid-page, in the same words', async (routePath) => {
    const pattern = routePath.startsWith('/l/') ? '/l/:slug' : routePath;
    const { container } = await renderRoute(routePath, pattern);
    const strips = container.querySelectorAll('[data-testid="cta-strip"]');

    expect(strips).toHaveLength(1);
    const headerButton = container.querySelector('header a.btn-primary');
    expect(strips[0].querySelector('a.btn-primary')?.textContent?.trim()).toBe(headerButton?.textContent?.trim());
    expect(strips[0].querySelector('a.btn-primary')).toHaveAttribute('href', headerButton?.getAttribute('href') ?? '');
    expect(strips[0].querySelector('a[href^="tel:"]')).not.toBeNull();
  });

  it('gives the pricing page a first step in its header: down to the estimate builder', async () => {
    const { container } = await renderRoute('/pricing');
    const button = container.querySelector('header a.btn-primary');

    expect(button?.textContent).toBe('Build your estimate');
    expect(button).toHaveAttribute('href', '#estimate');
    expect(container.querySelector('section#estimate')).not.toBeNull();
    expect(container.querySelector('header a.btn-ghost-dark')).toHaveAttribute('href', '/contact');
  });

  it('links a service page to its guide only when the guide exists', async () => {
    const withGuide = await renderRoute('/service-category/managed-it-services');
    expect(withGuide.container.querySelector('header a[href="/l/managed-it-guide"]')).not.toBeNull();
    withGuide.unmount();
    // /l/family-offices-guide is not a guide: production's button opened "Guide not found".
    const withoutGuide = await renderRoute('/service-category/family-offices');
    expect(withoutGuide.container.querySelector('a[href^="/l/"]')).toBeNull();
    expect(withoutGuide.container.querySelector('header a[href="/pricing"]')?.textContent).toBe('See pricing');
    withoutGuide.unmount();
  });

  it('checks the way back to all services on every local page', () => {
    expect(servicesLinkPaths).toEqual(expect.arrayContaining(LOCAL_PATHS));
  });

  it.each(servicesLinkPaths.map((routePath) => [routePath]))(
    '%s links back to the full list of services',
    async (routePath) => {
      // The local pages' breadcrumb does not pass through Services.
      const { container } = await renderRoute(routePath);
      expect(container.querySelector('main a[href="/services"]')?.textContent).toBe('See all IT services');
    },
  );

  it('lays out the home page sections the same way', async () => {
    Object.assign(cms, {
      hero: { headline_part1: 'When technology', headline_accent: 'matters most', headline_part2: ", make sure it's in the", headline_accent2: 'right hands.', cta_secondary: 'Call Us Now', phone: '+15615641846' },
      whyus: { headline: "Don't let your IT needs get lost in the current.", section_label: 'Why New Wave IT' },
      services: { headline: 'IT Services Built for Modern Business', section_label: 'What We Do' },
    });
    try {
      const [{ default: Hero }, { default: Services }, { default: WhyUs }] = await Promise.all([
        import('../components/Hero'),
        import('../components/Services'),
        import('../components/WhyUs'),
      ]);
      const { container } = render(
        <MemoryRouter>
          <Hero />
          <Services />
          <WhyUs />
        </MemoryRouter>,
      );
      expect(container.querySelector('h1')?.textContent).toBe("When technology matters most, make sure it's in the right hands.");
      expect(container.querySelectorAll('h1')).toHaveLength(1);
      expect(container.querySelectorAll('.nw-kicker')).toHaveLength(0);
      expect([...container.querySelectorAll('h2')].map((h) => h.textContent)).toEqual([
        'IT Services Built for Modern Business',
        'Industry solutions',
        "Don't let your IT needs get lost in the current.",
        'How it works',
      ]);
      expect(container.querySelector('a[href="tel:+15615641846"]')?.textContent).toBe('Call Us Now');
    } finally {
      for (const key of Object.keys(cms)) delete cms[key];
    }
  });

  it('prints the production CMS headlines once (the stored rows, 2026-10-27; /about\'s since 2026-12-31)', async () => {
    Object.assign(cms, {
      about: { headline: "South Florida's trusted IT partner", section_label: 'About Us' },
      whyus: { headline: "Don't let your IT needs get lost in the current.", section_label: 'Why New Wave IT' },
      services: { headline: 'IT Services Built for Modern Business', section_label: 'What We Do' },
      contact: { headline: 'Ready to get started?', headline_accent: "Let's talk.", section_label: 'Get In Touch' },
      pricing: { headline: 'Simple, Scalable', section_label: 'Transparent Pricing' },
    });
    try {
      const expected: Record<string, string> = {
        '/about': "South Florida's trusted IT partner",
        '/why-us': "Don't let your IT needs get lost in the current.",
        '/services': 'IT Services Built for Modern Business',
        '/contact': 'Ready to get started?',
        '/pricing': 'Simple, Scalable plans',
      };
      for (const [routePath, h1] of Object.entries(expected)) {
        const { container, unmount } = await renderRoute(routePath);
        expect(container.querySelector('h1')?.textContent).toBe(h1);
        expectStandardLayout(container);
        for (const label of ['About Us', 'Why New Wave IT', 'What We Do', 'Get In Touch', 'Transparent Pricing']) {
          expect(container.textContent).not.toContain(label);
        }
        unmount();
      }
    } finally {
      for (const key of Object.keys(cms)) delete cms[key];
    }
  });
});
