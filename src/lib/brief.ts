// Copy set for scanning, not for reading through (owner, 2027-01-01, "Build
// option A": the service and city pages read as walls of text). A Brief is one
// answer in parts: a sentence that answers, then short points, labelled facts
// or the rate list. The page draws the parts (components/brand/Brief.tsx) and
// briefText() writes the same parts as one string, which is what a FAQPage
// node states. Pure data, no React or DOM.

import { RATE_UNIT_NOTE, ratesSentence } from './publishedRates.js';

/** A labelled fact: "Hours" and "Monday to Friday, 8am to 6pm". */
export type Fact = { label: string; value: string };

export type Brief = {
  /** The answer itself, in one or two short sentences. */
  lead?: string;
  /** The six published monthly rates, as a list. */
  rates?: boolean;
  /** What the points are, when the lead does not already say: "Its work typically covers". */
  pointsTitle?: string;
  /** A few words each. */
  points?: readonly string[];
  /** The points are steps taken in order. */
  steps?: boolean;
  facts?: readonly Fact[];
  /** One closing sentence. */
  note?: string;
};

/** A paragraph as it has always been, or a Brief. */
export type Copy = string | Brief;

const sentence = (text: string) => (/[.?!]$/.test(text) ? text : `${text}.`);

/** The Brief as one string: every part the page shows, in the order it shows them. */
export function briefText(brief: Brief): string {
  const parts: string[] = [];
  if (brief.lead) parts.push(sentence(brief.lead));
  if (brief.rates) parts.push(ratesSentence(), RATE_UNIT_NOTE);
  if (brief.points?.length) parts.push(sentence(`${brief.pointsTitle ? `${brief.pointsTitle}: ` : ''}${brief.points.join('; ')}`));
  for (const fact of brief.facts ?? []) parts.push(sentence(`${fact.label}: ${fact.value}`));
  if (brief.note) parts.push(sentence(brief.note));
  return parts.join(' ');
}

export function copyText(copy: Copy): string {
  return typeof copy === 'string' ? copy : briefText(copy);
}

/** A question whose answer is a Brief: the page shows the parts, and `answer` is the same parts as text. */
export function faq(question: string, brief: Brief): { question: string; answer: string; brief: Brief } {
  return { question, answer: briefText(brief), brief };
}
