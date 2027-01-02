// The shared service page takes long-form copy, a visible FAQ and links to
// related pages as optional fields. A page that sets none of them renders as
// it always has; a page that sets them keeps the layout every IT page holds.

import { render } from '@testing-library/react';
import { DollarSign, Headphones } from 'lucide-react';
import { MemoryRouter } from 'react-router-dom';
import { describe, expect, it, vi } from 'vitest';
import { faqPageNode, type FaqItem } from '../../lib/structuredData';
import { ServiceCategoryPage, type ServiceCategoryPageData } from './ServiceCategoryPage';

vi.mock('../../lib/useContent', () => ({ useContent: () => ({}) }));
vi.mock('../Navbar', () => ({ default: () => null }));
vi.mock('../Footer', () => ({ default: () => null }));

const base: ServiceCategoryPageData = {
  icon: Headphones,
  name: 'IT Support in Fort Lauderdale',
  heroTitle: 'IT support for Fort Lauderdale businesses',
  description: 'Help desk, remote, and on-site IT support.',
  details: 'New Wave IT supports offices from 710 NW 5th Ave in Fort Lauderdale.',
  highlights: ['24/7 help desk access', 'Flat per-device pricing'],
  seoLink: '/pricing',
  guideLabel: 'See our pricing',
  featureTitle: 'What IT support covers',
  featureCards: [{ icon: Headphones, title: 'Help Desk', description: 'Password resets, email problems, and printers.' }],
  sections: [
    {
      title: 'Published, per-device pricing',
      description: 'Every rate is on the price list.',
      cards: [{ icon: DollarSign, title: '$105 per computer', description: 'Per computer or device, per month.' }],
    },
    { title: 'How getting started works', ordered: true, items: ['A free assessment.', 'A written quote.'] },
  ],
  ctaTitle: 'Need IT support in Fort Lauderdale?',
};

const faqs: FaqItem[] = [
  {
    question: 'Where is the New Wave IT office?',
    answer: 'The office is at 710 NW 5th Ave, Suite 1072, Fort Lauderdale, FL 33311. It is open Monday to Friday, 8am to 6pm.',
  },
  {
    question: 'What does IT support cost per computer?',
    answer: 'Support is $105 per computer per month on the published price list, plus $5 per user account and $175 per managed server.',
  },
];

const full: ServiceCategoryPageData = {
  ...base,
  overviewTitle: 'What is IT support from New Wave IT?',
  overviewBody: ['The second overview paragraph names the help desk.', 'The third overview paragraph names on-site visits.'],
  sections: [
    {
      ...base.sections![0],
      body: ['The first pricing paragraph lists the monthly rate per computer.', 'The second pricing paragraph lists the rate per server.'],
    },
    base.sections![1],
  ],
  faqs,
  relatedLinks: [
    { label: 'Managed IT services in Fort Lauderdale', href: '/managed-it-services-fort-lauderdale', description: 'Monitoring, patching, and backup at a flat monthly rate.' },
    { label: 'Pricing', href: '/pricing' },
  ],
};

function renderPage(data: ServiceCategoryPageData) {
  const { container } = render(
    <MemoryRouter>
      <ServiceCategoryPage data={data} breadcrumbs={[{ name: 'IT Support Fort Lauderdale', path: '/it-support-fort-lauderdale' }]} />
    </MemoryRouter>,
  );
  const main = container.querySelector('main') as HTMLElement;
  return { container, main };
}

const h2s = (root: HTMLElement) => [...root.querySelectorAll('h2')].map((heading) => heading.textContent);
const byText = (root: HTMLElement, selector: string, text: string) => [...root.querySelectorAll(selector)].find((element) => element.textContent === text) as HTMLElement;
/** Whether each band is Pure White, down to (not including) the dark closing band. */
const whiteBands = (main: HTMLElement) => [...main.querySelectorAll(':scope > section')].slice(0, -1).map((band) => band.className.includes('bg-[var(--nw-pure-white)]'));

/**
 * The page as scripts/geo_citability.py reads it: asides, headers, navs,
 * footers and forms dropped, then every paragraph and list filed under the
 * heading before it.
 */
function blocksUnderHeadings(main: HTMLElement): Map<string, string[]> {
  const copy = main.cloneNode(true) as HTMLElement;
  copy.querySelectorAll('script, style, nav, footer, header, aside, form').forEach((element) => element.remove());
  const blocks = new Map<string, string[]>();
  let heading = '';
  for (const element of copy.querySelectorAll('h1, h2, h3, h4, p, ul, ol, table')) {
    if (/^H\d$/.test(element.tagName)) heading = element.textContent ?? '';
    else blocks.set(heading, [...(blocks.get(heading) ?? []), element.textContent ?? '']);
  }
  return blocks;
}

describe('ServiceCategoryPage without the long-form fields', () => {
  it('renders the bands it always has: no FAQ, no related links, the Overview title', () => {
    const { main } = renderPage(base);

    expect(h2s(main)).toEqual(['Overview', 'What IT support covers', 'Published, per-device pricing', 'How getting started works', 'Need IT support in Fort Lauderdale?']);
    expect(main.textContent).not.toContain('Frequently asked questions');
    expect(main.textContent).not.toContain('Related services and areas');
    // Overview, feature, two sections: white and base in turn.
    expect(whiteBands(main)).toEqual([true, false, true, false]);
  });

  it('treats empty lists as unset', () => {
    const { main } = renderPage({ ...base, overviewBody: [], faqs: [], relatedLinks: [] });

    expect(h2s(main)).toEqual(['Overview', 'What IT support covers', 'Published, per-device pricing', 'How getting started works', 'Need IT support in Fort Lauderdale?']);
  });
});

describe('ServiceCategoryPage with the long-form fields', () => {
  it('places the FAQ and the related links after the sections and before the closing band', () => {
    const { main } = renderPage(full);

    expect(h2s(main)).toEqual([
      'What is IT support from New Wave IT?',
      'What IT support covers',
      'Published, per-device pricing',
      'How getting started works',
      'Frequently asked questions',
      'Related services and areas',
      'Need IT support in Fort Lauderdale?',
    ]);
    expect(whiteBands(main)).toEqual([true, false, true, false, true, false]);
  });

  it('keeps the bands alternating when a page has no feature band and no FAQ', () => {
    const { main } = renderPage({ ...full, featureCards: undefined, faqs: undefined });

    // Overview, two sections, related links.
    expect(whiteBands(main)).toEqual([true, false, true, false]);
  });

  it('shows each question as an h3 with its answer in the paragraph under it, nothing folded away', () => {
    const { main } = renderPage(full);
    const band = byText(main, 'h2', 'Frequently asked questions').closest('section') as HTMLElement;

    const questions = [...band.querySelectorAll('h3')];
    expect(questions.map((question) => question.textContent)).toEqual(faqs.map((item) => item.question));
    questions.forEach((question, index) => {
      const answer = question.nextElementSibling as HTMLElement;
      expect(answer.tagName).toBe('P');
      expect(answer.textContent).toBe(faqs[index].answer);
    });
    expect(band.querySelector('details, summary, script, button')).toBeNull();
    // The one aside in the band is the page's next step beside the questions; no question sits in it.
    const asides = [...band.querySelectorAll('aside')];
    expect(asides).toHaveLength(1);
    expect(asides[0].querySelector('h3')).toBeNull();
  });

  it('shows exactly the strings the FAQPage node states', () => {
    const { main } = renderPage(full);
    const band = byText(main, 'h2', 'Frequently asked questions').closest('section') as HTMLElement;
    const shown = [...band.querySelectorAll('h3')].map((question) => ({
      '@type': 'Question',
      name: question.textContent,
      acceptedAnswer: { '@type': 'Answer', text: question.nextElementSibling?.textContent },
    }));

    expect(faqPageNode(faqs).mainEntity).toEqual(shown);
  });

  it('links each related page by its label, with the description beside it as plain text', () => {
    const { main } = renderPage(full);
    const band = byText(main, 'h2', 'Related services and areas').closest('section') as HTMLElement;

    const links = [...band.querySelectorAll('a')];
    expect(links.map((link) => [link.getAttribute('href'), link.textContent])).toEqual([
      ['/managed-it-services-fort-lauderdale', 'Managed IT services in Fort Lauderdale'],
      ['/pricing', 'Pricing'],
    ]);
    expect(band.querySelectorAll('li')).toHaveLength(2);
    expect(links[0].nextElementSibling?.textContent).toBe('Monitoring, patching, and backup at a flat monthly rate.');
    expect(links[0].nextElementSibling?.querySelector('a')).toBeNull();
    // A link without a description stands alone.
    expect(links[1].nextElementSibling).toBeNull();
  });

  it('takes its own titles for the FAQ and the related links', () => {
    const { main } = renderPage({ ...full, faqTitle: 'Questions about IT support in Fort Lauderdale', relatedTitle: 'More from New Wave IT' });

    expect(h2s(main)).toContain('Questions about IT support in Fort Lauderdale');
    expect(h2s(main)).toContain('More from New Wave IT');
    expect(h2s(main)).not.toContain('Frequently asked questions');
    expect(h2s(main)).not.toContain('Related services and areas');
  });

  it('replaces the Overview title and adds the overview paragraphs after the details', () => {
    const { main } = renderPage(full);

    expect(h2s(main)).not.toContain('Overview');
    const band = byText(main, 'h2', 'What is IT support from New Wave IT?').closest('section') as HTMLElement;
    const paragraphs = [...band.querySelectorAll('p')].filter((paragraph) => !paragraph.closest('aside'));
    expect(paragraphs.map((paragraph) => paragraph.textContent)).toEqual([base.details, ...full.overviewBody!]);
  });

  it("puts a section's paragraphs after its description and before its cards", () => {
    const { main } = renderPage(full);
    const band = byText(main, 'h2', 'Published, per-device pricing').closest('section') as HTMLElement;

    expect([...band.querySelectorAll('p')].map((paragraph) => paragraph.textContent)).toEqual([
      'Every rate is on the price list.',
      'The first pricing paragraph lists the monthly rate per computer.',
      'The second pricing paragraph lists the rate per server.',
      'Per computer or device, per month.',
    ]);
  });

  it('keeps the long-form copy where a reader that drops asides finds it under its heading', () => {
    const { main } = renderPage(full);
    const blocks = blocksUnderHeadings(main);

    expect(blocks.get('What is IT support from New Wave IT?')).toEqual([base.details, ...full.overviewBody!]);
    expect(blocks.get('Published, per-device pricing')).toEqual(['Every rate is on the price list.', ...full.sections![0].body!]);
    for (const item of faqs) expect(blocks.get(item.question)).toEqual([item.answer]);
    // The related links are one list, each description counted once.
    expect(blocks.get('Related services and areas')).toHaveLength(1);
  });

  it('holds the layout every New Wave IT page holds', () => {
    const { container, main } = renderPage(full);

    const h1s = container.querySelectorAll('h1');
    expect(h1s).toHaveLength(1);
    expect(h1s[0].closest('header')).not.toBeNull();
    expect(container.querySelectorAll('.nw-kicker')).toHaveLength(0);
    const levels = [...container.querySelectorAll('h1, h2, h3, h4, h5, h6')].map((heading) => Number(heading.tagName[1]));
    levels.forEach((level, index) => {
      if (index) expect(level).toBeLessThanOrEqual(levels[index - 1] + 1);
    });
    const chips = [...container.querySelectorAll('.rounded-full')].filter((element) => /[A-Za-z]/.test(element.textContent ?? ''));
    expect(chips).toEqual([]);
    expect(main.querySelector('a[href="/services"]')?.textContent).toBe('See all IT services');
    expect(container.innerHTML).not.toContain('<script');
  });
});

// Owner, 2027-01-01: "Option a" (the card-grid mockups). A group of features is
// a ledger of rows, not a grid of boxed cards with an icon tile above each title.
describe('ServiceCategoryPage feature groups', () => {
  const withItems: ServiceCategoryPageData = {
    ...base,
    featureCards: [
      { icon: Headphones, title: 'Help Desk', description: 'Password resets, email problems, and printers.', items: ['Remote help', 'On-site visits'] },
      { icon: DollarSign, title: 'Flat Pricing', description: 'One rate per computer.' },
      { icon: Headphones, title: 'Monitoring', description: 'Watched around the clock.' },
    ],
  };

  it('lists a group as rows: an article each, its title an h3, its text beside it', () => {
    const { main } = renderPage(withItems);
    const band = byText(main, 'h2', 'What IT support covers').closest('section') as HTMLElement;
    const ledger = band.querySelector('[data-role="ledger"]') as HTMLElement;

    expect(ledger).toHaveClass('nw-ledger');
    const rows = [...ledger.children] as HTMLElement[];
    expect(rows.map((row) => row.tagName)).toEqual(['ARTICLE', 'ARTICLE', 'ARTICLE']);
    expect(rows.map((row) => row.querySelector('h3')?.textContent)).toEqual(['Help Desk', 'Flat Pricing', 'Monitoring']);
    expect(rows[0].querySelector('p')?.textContent).toBe('Password resets, email problems, and printers.');
    // A card's points follow its description, inside the same row.
    expect([...rows[0].querySelectorAll('li')].map((point) => point.textContent)).toEqual(['Remote help', 'On-site visits']);
    expect(rows[1].querySelector('ul')).toBeNull();
  });

  it('draws no box and no icon tile in any group', () => {
    const { main } = renderPage(withItems);

    for (const ledger of main.querySelectorAll('[data-role="ledger"]')) {
      expect(ledger.querySelector('.rounded-lg, .nw-icon-signal, .nw-surface, [style*="background"]')).toBeNull();
      for (const icon of ledger.querySelectorAll('article > div > svg')) expect(icon.getAttribute('aria-hidden')).toBe('true');
    }
    // Both groups of the fixture: the feature band and the section that holds cards.
    expect(main.querySelectorAll('[data-role="ledger"]')).toHaveLength(2);
    expect(main.querySelector('.grid.gap-4.lg\\:grid-cols-3')).toBeNull();
  });
});

// Owner, 2027-01-01: "a ton of text, and no moving images or true design
// engineering to draw the eyes and engage customers with a CTA". The template
// opens with one moving picture, keeps the page's next step beside the long
// text, repeats it once between the features and the detail, and fills the
// empty half beside a section's paragraphs. No sentence of copy is removed.
describe('ServiceCategoryPage page flow', () => {
  const three = ['Help desk', 'Remote support', 'On-site visits'].map((title) => ({ icon: Headphones, title, description: `${title} for the office.` }));
  const flow: ServiceCategoryPageData = { ...full, assessmentLabel: 'Request an IT assessment', featureCards: three };
  const bandOf = (main: HTMLElement, title: string) => byText(main, 'h2', title).closest('section') as HTMLElement;

  it('opens with one picture that names its first three features', () => {
    const { container } = renderPage(flow);
    const scenes = container.querySelectorAll('[data-testid="service-scene"]');

    expect(scenes).toHaveLength(1);
    expect(scenes[0].closest('header')).not.toBeNull();
    expect(scenes[0]).toHaveAttribute('aria-hidden', 'true');
    expect([...scenes[0].querySelectorAll('.nw-service-parts li')].map((item) => item.textContent)).toEqual(['Help desk', 'Remote support', 'On-site visits']);
  });

  it('draws no picture from fewer than three features, or from a list of prices', () => {
    expect(renderPage(full).container.querySelector('[data-testid="service-scene"]')).toBeNull();

    const prices = ['$105 per computer', '$5 per user', '$175 per server'].map((title) => ({ icon: DollarSign, title, description: 'Per month.' }));
    const priced = renderPage({ ...full, featureCards: undefined, sections: [{ title: 'Published rates', cards: prices }, { title: 'What the team covers', cards: three }] });
    expect([...priced.container.querySelectorAll('.nw-service-parts li')].map((item) => item.textContent)).toEqual(['Help desk', 'Remote support', 'On-site visits']);

    expect(renderPage({ ...full, featureCards: undefined, sections: [{ title: 'Published rates', cards: prices }] }).container.querySelector('[data-testid="service-scene"]')).toBeNull();
  });

  it("keeps the highlights at their own height beside the overview, with the page's next step in them", () => {
    const { main } = renderPage(flow);
    const card = bandOf(main, 'What is IT support from New Wave IT?').querySelector('aside') as HTMLElement;

    expect(card).toHaveClass('self-start', 'lg:sticky', 'lg:top-28');
    expect(card.querySelector('a.btn-primary')).toHaveAttribute('href', '/contact');
    expect(card.querySelector('a.btn-primary')?.textContent).toBe('Request an IT assessment');
    expect(card.querySelector('a[href^="tel:"]')).toHaveAttribute('href', 'tel:5615641846');
    expect(card.querySelector('a[href="/services"]')?.textContent).toBe('See all IT services');
    // Every highlight is still listed.
    for (const highlight of base.highlights) expect(card.textContent).toContain(highlight);
  });

  it('repeats the next step once, between the features and the detail', () => {
    const { main } = renderPage(flow);
    const strips = main.querySelectorAll('[data-testid="cta-strip"]');

    expect(strips).toHaveLength(1);
    expect(strips[0].querySelector('a.btn-primary')?.textContent).toBe('Request an IT assessment');
    expect(bandOf(main, 'What IT support covers').compareDocumentPosition(strips[0]) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
    expect(strips[0].compareDocumentPosition(bandOf(main, 'Published, per-device pricing')) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
    // It adds no heading: the page's outline is the sections' own.
    expect(strips[0].querySelector('h1, h2, h3, h4')).toBeNull();
  });

  it('has no strip on a page with nothing after its features', () => {
    const { main } = renderPage({ ...base, sections: undefined });
    expect(main.querySelector('[data-testid="cta-strip"]')).toBeNull();
  });

  it("sets a section's paragraphs beside its rows, and leaves a section without both as it was", () => {
    const { main } = renderPage(flow);
    const band = bandOf(main, 'Published, per-device pricing');
    const split = band.querySelector('.lg\\:grid') as HTMLElement;

    expect(split).not.toBeNull();
    expect(split.children).toHaveLength(2);
    const text = split.children[0] as HTMLElement;
    expect([...text.querySelectorAll('.nw-measure p')].map((paragraph) => paragraph.textContent)).toEqual(full.sections![0].body);
    expect(split.children[1]).toHaveClass('nw-ledger');
    expect(bandOf(main, 'How getting started works').querySelector('.lg\\:grid')).toBeNull();
  });

  // Owner, 2027-01-02, from a picture of a short paragraph at the top of a taller list of rows:
  // "center the sections". The title sits in the text's column and the two columns are centred on
  // each other, so neither is left hanging at the top of the other.
  it('centres the text and the rows beside it on each other, the title in the text column', () => {
    const { main } = renderPage(flow);
    const band = bandOf(main, 'Published, per-device pricing');
    const split = band.querySelector('.lg\\:grid') as HTMLElement;
    const text = split.children[0] as HTMLElement;

    expect(split).toHaveClass('lg:items-center');
    expect(band.querySelectorAll('h2')).toHaveLength(1);
    expect(text.querySelector('h2')?.textContent).toBe('Published, per-device pricing');
    // Reading order is unchanged: the title, its text, then the rows.
    const title = text.querySelector('h2') as HTMLElement;
    const body = text.querySelector('.nw-measure') as HTMLElement;
    expect(title.compareDocumentPosition(body) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
    expect(body.compareDocumentPosition(split.children[1]) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
    // A section with no rows beside its text keeps its title above, as it was.
    const plain = bandOf(main, 'How getting started works');
    expect(plain.querySelector('.lg\\:items-center')).toBeNull();
    expect(plain.querySelector('h2')?.textContent).toBe('How getting started works');
  });

  it("puts the page's next step beside the questions on a wide screen", () => {
    const { main } = renderPage(flow);
    const aside = bandOf(main, 'Frequently asked questions').querySelector('aside') as HTMLElement;

    expect(aside).toHaveClass('hidden', 'lg:block');
    expect(aside).toHaveAttribute('data-nosnippet');
    expect(aside.querySelector('a.btn-primary')?.textContent).toBe('Request an IT assessment');
    expect(aside.querySelector('a[href^="tel:"]')).toHaveAttribute('href', 'tel:5615641846');
  });

  // Owner, 2027-01-01: "Match the wording". The closing band said "Request an assessment" on pages
  // whose other buttons said something else; a page has one label now, its header button's.
  it('says one thing on every button that leads to the contact page, the closing band included', () => {
    const { container, main } = renderPage(flow);
    const buttons = [...container.querySelectorAll('a.btn-primary[href="/contact"]')];

    expect(buttons).toHaveLength(5);
    expect(new Set(buttons.map((button) => button.textContent))).toEqual(new Set(['Request an IT assessment']));
    const bands = [...main.querySelectorAll(':scope > section')];
    const closing = bands[bands.length - 1] as HTMLElement;
    expect(closing.querySelector('h2')?.textContent).toBe('Need IT support in Fort Lauderdale?');
    expect(closing.querySelector('a.btn-primary')?.textContent).toBe('Request an IT assessment');
  });

  it('keeps "Request an assessment" everywhere on a page that names no label of its own', () => {
    const { container } = renderPage(full);
    const labels = [...container.querySelectorAll('a.btn-primary[href="/contact"]')].map((button) => button.textContent);
    expect(new Set(labels)).toEqual(new Set(['Request an assessment']));
  });

  it('leaves the phone bar to the app, which draws one for every selling page', () => {
    expect(renderPage(flow).container.querySelector('[data-testid="phone-bar"]')).toBeNull();
  });

  it('promises no response time and states no figure in the words it adds', () => {
    const { main } = renderPage(flow);
    const added = [...main.querySelectorAll('[data-nosnippet] p')].map((paragraph) => paragraph.textContent);

    expect(added).toEqual(['See how this would work for your business.', 'Have a question that is not here?', 'Ask the team that would do the work.']);
    for (const line of added) expect(line).not.toMatch(/\d|minute|hour|same day|guarantee/i);
  });
});

