import { render } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { describe, expect, it } from 'vitest';
import { briefText, copyText, faq, type Brief } from '../../lib/brief';
import { COMPANY_FACTS, COUNTIES_SERVED, OFFICE_ADDRESS } from '../../lib/companyFacts';
import { PUBLISHED_RATES, RATE_UNIT_NOTE, rateRows, ratesSentence, usd } from '../../lib/publishedRates';
import { faqPageNode } from '../../lib/structuredData';
import { BriefBlock, FactList, RateList } from './Brief';
import { FaqSection } from './FaqSection';

// Owner, 2027-01-01: "these all seem too wordy", then "Build option A" from the mockups. A long
// paragraph becomes a Brief: a sentence that answers, then short points, labelled facts or the
// rate list. The page shows the parts and the FAQPage node states the same parts as text.

const words = (text: string) => text.split(/\s+/).filter(Boolean).length;
const inRouter = (node: React.ReactNode) => render(<MemoryRouter>{node}</MemoryRouter>);

const full: Brief = {
  lead: 'It starts with a free IT assessment',
  pointsTitle: 'Then',
  steps: true,
  points: ['A written quote', 'An onboarding plan', 'Steady-state support'],
  facts: [{ label: 'Cities', value: 'Fort Lauderdale and Miami' }],
  note: 'To begin, call the office.',
};

describe('briefText', () => {
  it('writes every part the page shows, in the order it shows them', () => {
    expect(briefText(full)).toBe(
      'It starts with a free IT assessment. Then: A written quote; An onboarding plan; Steady-state support. Cities: Fort Lauderdale and Miami. To begin, call the office.',
    );
  });

  it('states the six rates where the page draws the rate list', () => {
    expect(briefText({ lead: 'Flat monthly rates.', rates: true })).toBe(`Flat monthly rates. ${ratesSentence()} ${RATE_UNIT_NOTE}`);
  });

  it('leaves a paragraph as it is', () => {
    expect(copyText('A paragraph.')).toBe('A paragraph.');
    expect(copyText({ lead: 'A lead' })).toBe('A lead.');
  });

  it('builds a question whose answer text is its parts, which is what the FAQPage node states', () => {
    const item = faq('How does a business get started?', full);
    expect(item.answer).toBe(briefText(full));
    expect(item.brief).toBe(full);
    const node = faqPageNode([item]) as { mainEntity: { name: string; acceptedAnswer: { text: string } }[] };
    expect(node.mainEntity[0].name).toBe('How does a business get started?');
    expect(node.mainEntity[0].acceptedAnswer.text).toBe(item.answer);
  });
});

describe('BriefBlock', () => {
  it('draws the lead, the points as steps, the facts and the note, and every word of the text is on the page', () => {
    const { container } = inRouter(<BriefBlock brief={full} />);
    const block = container.querySelector('[data-brief]') as HTMLElement;

    expect(block.querySelector('p.nw-lead')?.textContent).toBe(full.lead);
    expect(block.querySelector('.nw-points-title')?.textContent).toBe('Then');
    expect(block.querySelector('ol.nw-points')).not.toBeNull();
    expect([...block.querySelectorAll('.nw-points > li')].map((li) => li.textContent)).toEqual(full.points);
    expect([...block.querySelectorAll('dl.nw-facts > div[data-fact]')].map((row) => [row.querySelector('dt')?.textContent, row.querySelector('dd')?.textContent])).toEqual([['Cities', 'Fort Lauderdale and Miami']]);
    expect(block.querySelector('p.nw-note')?.textContent).toBe(full.note);
    // Nothing is tucked away: no accordion, no hidden part, no heading of its own.
    expect(block.querySelector('details, [hidden], [aria-hidden="true"], h1, h2, h3, h4')).toBeNull();
    for (const part of [full.lead, ...(full.points ?? []), 'Fort Lauderdale and Miami', full.note]) expect(block.textContent).toContain(part);
  });

  it('draws unordered points as a list and leaves out the parts a Brief does not have', () => {
    const { container } = inRouter(<BriefBlock brief={{ lead: 'One sentence.', points: ['A', 'B', 'C'] }} variant="answer" />);
    expect(container.querySelector('ul.nw-points')).not.toBeNull();
    expect(container.querySelector('.nw-brief-answer')).not.toBeNull();
    expect(container.querySelector('.nw-points-title, dl, .nw-note, [data-testid="rate-list"]')).toBeNull();
  });
});

describe('RateList', () => {
  it('lists the six published rates, each reading as the rates sentence states it', () => {
    const { container } = inRouter(<RateList />);
    const items = [...container.querySelectorAll('ul.nw-rates > li')].map((li) => li.textContent?.replace(/\s+/g, ' ').trim());

    expect(items).toEqual([
      '$105 per computer or device',
      '$5 per employee or user account',
      '$175 per managed server',
      '$50 per location for network monitoring',
      '$32 per Office 365 account for licensing only',
      '$38 per Office 365 account for licensing and email',
    ]);
    // One source: every figure is PUBLISHED_RATES', in the sentence's order, and the sentence carries each too.
    expect(rateRows().map((row) => row.price)).toEqual(Object.values(PUBLISHED_RATES).map((rate) => usd(rate.dollars)));
    for (const row of rateRows()) expect(ratesSentence()).toContain(`${row.price} per `);
    expect(container.querySelector('.nw-note')?.textContent).toContain(RATE_UNIT_NOTE);
    expect(container.querySelector('a[href="/pricing#estimate"]')?.textContent).toBe('Build your estimate');
  });

  it('keeps to one column where the space is narrow, and drops the estimate link on request', () => {
    const { container } = inRouter(<RateList columns={1} estimateLink={false} />);
    expect(container.querySelector('ul.nw-rates')?.getAttribute('data-columns')).toBe('1');
    expect(container.querySelector('a')).toBeNull();
  });
});

describe('company facts', () => {
  it('states what the pages said in a paragraph, as six short rows', () => {
    const { container } = inRouter(<FactList facts={COMPANY_FACTS} />);
    const text = container.textContent ?? '';

    expect(COMPANY_FACTS.map((fact) => fact.label)).toEqual(['Founded', 'Team', 'Office', 'Serves', 'Hours', 'Partner']);
    for (const fact of ['2022', '5 to 10 people', 'certified engineers', 'dedicated account manager', OFFICE_ADDRESS, COUNTIES_SERVED, 'remote support and on-site visits', 'Monday to Friday, 8am to 6pm', '24/7 emergency line', 'Microsoft and Cisco']) {
      expect(text, fact).toContain(fact);
    }
    for (const fact of COMPANY_FACTS) {
      expect(fact.label.length, fact.label).toBeLessThanOrEqual(11);
      expect(words(fact.value), fact.label).toBeLessThanOrEqual(22);
    }
    // Where the office is, never where there is none; no tool named.
    expect(text).not.toMatch(/no (New Wave IT )?office|Huntress|NinjaOne|ConnectWise|SentinelOne|SuperOps/i);
  });
});

describe('FaqSection with a Brief', () => {
  it('shows the parts under the question, in the open, and a plain answer as a paragraph', () => {
    const items = [faq('How much does it cost?', { lead: 'Flat monthly rates.', rates: true }), { question: 'Where is the office?', answer: 'In Fort Lauderdale.' }];
    const { container } = inRouter(<FaqSection items={items} />);
    const blocks = [...container.querySelectorAll('.nw-measure > div')];

    expect(blocks).toHaveLength(2);
    expect(blocks[0].querySelector('h3')?.textContent).toBe('How much does it cost?');
    expect(blocks[0].querySelector('.nw-brief-answer p.nw-lead')?.textContent).toBe('Flat monthly rates.');
    expect(blocks[0].querySelectorAll('ul.nw-rates > li')).toHaveLength(6);
    expect(blocks[0].querySelector('ul.nw-rates')?.getAttribute('data-columns')).toBe('1');
    expect(blocks[1].querySelector('[data-brief]')).toBeNull();
    expect(blocks[1].querySelector('p')?.textContent).toBe('In Fort Lauderdale.');
    expect(container.querySelector('details')).toBeNull();
  });
});
