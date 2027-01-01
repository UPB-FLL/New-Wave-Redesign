import type { ReactNode } from 'react';
import type { FaqItem } from '../../lib/structuredData';
import { BriefBlock } from './Brief';
import { Section } from './Section';
import { SectionHeading } from './SectionHeading';

type FaqSectionProps = {
  title?: string;
  items: readonly FaqItem[];
  tone?: 'white' | 'base';
  /** A block beside the questions from the lg breakpoint (the page's next step), where the column's other half was empty. */
  aside?: ReactNode;
};

/**
 * A page's questions, every answer in the open: no accordion, so a reader
 * without JavaScript gets the whole answer, directly under its question: a
 * paragraph, or a Brief's parts (a sentence, then points, facts or the rate
 * list). Pass the same items to faqPageNode() so the FAQPage node states what
 * is shown here (an item built with faq() carries the same parts as text).
 */
export function FaqSection({ title, items, tone = 'white', aside }: FaqSectionProps) {
  if (!items.length) return null;
  const questions = (
      <div className="nw-measure mt-8">
        {items.map((item) => (
          <div key={item.question} className="border-t py-6 last:pb-0" style={{ borderColor: 'var(--nw-mist-gray)' }}>
            <h3 className="text-lg font-bold text-[var(--nw-current-navy)]">{item.question}</h3>
            {item.brief ? (
              <BriefBlock brief={item.brief} variant="answer" className="mt-2" />
            ) : (
              <p className="mt-2 text-base leading-relaxed text-[var(--nw-slate)]">{item.answer}</p>
            )}
          </div>
        ))}
      </div>
  );
  return (
    <Section tone={tone}>
      <SectionHeading title={title || 'Frequently asked questions'} />
      {aside ? (
        <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,22rem)] lg:gap-16">
          {questions}
          <aside className="hidden lg:mt-8 lg:block" data-nosnippet="" aria-label="Ask the team">{aside}</aside>
        </div>
      ) : questions}
    </Section>
  );
}
