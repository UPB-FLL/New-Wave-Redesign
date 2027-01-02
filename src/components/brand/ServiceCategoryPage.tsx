import { Phone, type LucideIcon } from 'lucide-react';
import { Link } from 'react-router-dom';
import type { Crumb } from '../../lib/pageMeta';
import { SERVICE_GUIDE_SUMMARIES } from '../../lib/serviceGuides';
import type { Copy } from '../../lib/brief';
import type { FaqItem } from '../../lib/structuredData';
import { BriefBlock } from './Brief';
import { useContent } from '../../lib/useContent';
import Footer from '../Footer';
import Navbar from '../Navbar';
import { CheckList } from './CheckList';
import { CtaBand } from './CtaBand';
import { CtaStrip } from './CtaStrip';
import { FaqSection } from './FaqSection';
import { Ledger, LedgerRow } from './Ledger';
import { PageHeader } from './PageHeader';
import { RelatedLinks, type RelatedLink } from './RelatedLinks';
import { Section } from './Section';
import { SectionHeading } from './SectionHeading';
import { ServiceScene } from './ServiceScene';

export type { FaqItem, RelatedLink };

export type ServicePageCard = {
  icon: LucideIcon;
  title: string;
  description: string;
  items?: string[];
};

export type ServicePageSection = {
  title: string;
  description?: string;
  /** Under the heading, before the cards and items: paragraphs, or a Brief set for scanning. */
  body?: Copy[];
  cards?: ServicePageCard[];
  items?: string[];
  /** The items are steps taken in order, so they are numbered. */
  ordered?: boolean;
  callout?: string;
};

export type ServiceCategoryPageData = {
  icon: LucideIcon;
  name: string;
  description: string;
  /** The overview: a paragraph, or a Brief (the sentence that answers, then points). */
  details: Copy;
  highlights: string[];
  /** The page's guide (/l/…), or another page to read next. A guide that does not exist is never linked. */
  seoLink: string;
  /** Replaces the "Overview" title, often with the question the overview answers. */
  overviewTitle?: string;
  /** More of the overview, after `details`. */
  overviewBody?: Copy[];
  heroTitle?: string;
  heroDescription?: string;
  assessmentLabel?: string;
  guideLabel?: string;
  featureTitle?: string;
  featureDescription?: string;
  featureCards?: ServicePageCard[];
  sections?: ServicePageSection[];
  /** Questions and answers, shown in full after the sections. Hand the same list to the page's FAQPage node. */
  faqs?: FaqItem[];
  faqTitle?: string;
  /** Other pages to read next, after the questions: the links between services and areas. */
  relatedLinks?: RelatedLink[];
  relatedTitle?: string;
  ctaTitle?: string;
  ctaDescription?: string;
};

function readNextLink(seoLink: string): boolean {
  if (!seoLink.startsWith('/l/')) return true;
  return Object.prototype.hasOwnProperty.call(SERVICE_GUIDE_SUMMARIES, seoLink.slice(3));
}

/**
 * A group of features: one row each, the name on the left and what it means on
 * the right. Beside a section's paragraphs (`beside`) the column is narrow, so
 * each row stacks its name over its text.
 */
function CardGrid({ cards, beside = false }: { cards: ServicePageCard[]; beside?: boolean }) {
  return (
    <Ledger className={beside ? 'mt-8 lg:mt-0' : 'mt-10'}>
      {cards.map((card) => (
        <LedgerRow key={card.title} icon={card.icon} title={card.title} description={card.description} layout={beside ? 'stacked' : 'wide'}>
          {card.items?.length ? <CheckList items={card.items} dense columns={2} className="mt-4" /> : null}
        </LedgerRow>
      ))}
    </Ledger>
  );
}

export function ServiceCategoryPage({ data, breadcrumbs }: { data: ServiceCategoryPageData; breadcrumbs?: readonly Crumb[] }) {
  const Icon = data.icon;
  const title = data.heroTitle || data.name;
  const description = data.heroDescription || data.description;
  const actionLabel = data.assessmentLabel || 'Request an assessment';
  // The footer's section: every page already loads it for the footer itself.
  const footer = useContent('footer');
  const phone = footer.phone || '(561) 564-1846';
  // The header's picture names three parts of the service in the page's own words: its first three
  // features, or the first section's that lists three. A list of prices is not a list of parts.
  const names = (cards?: ServicePageCard[]) => (cards && cards.length >= 3 && !cards.some((card) => card.title.includes('$')) ? cards : undefined);
  const sceneCards = names(data.featureCards) ?? data.sections?.map((section) => names(section.cards)).find(Boolean) ?? [];
  const sceneNodes = sceneCards.slice(0, 3).map((card) => ({ icon: card.icon, label: card.title }));
  // Bands alternate from the overview (0) down, whichever of them a page has.
  const bandTone = (position: number) => (position % 2 ? 'base' : 'white');
  const firstSection = data.featureCards?.length ? 2 : 1;
  const faqBand = firstSection + (data.sections?.length ?? 0);
  const relatedBand = faqBand + (data.faqs?.length ? 1 : 0);

  return (
    <div className="min-h-screen bg-[var(--nw-cloud-white)]">
      <Navbar />
      <PageHeader
        breadcrumbs={breadcrumbs}
        title={title}
        description={description}
        aside={sceneNodes.length === 3 ? <ServiceScene icon={Icon} nodes={sceneNodes} /> : undefined}
        actions={
          <>
            <Link to="/contact" className="btn-primary">
              {actionLabel}
            </Link>
            {readNextLink(data.seoLink) ? (
              <Link to={data.seoLink} className="btn-ghost-dark">{data.guideLabel || 'Read the guide'}</Link>
            ) : (
              <Link to="/pricing" className="btn-ghost-dark">See pricing</Link>
            )}
          </>
        }
      />

      <main>
        <Section tone="white">
          <div className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
            <div>
              <SectionHeading title={data.overviewTitle || 'Overview'} />
              {typeof data.details === 'string' ? (
                <p className="mt-5 text-base leading-relaxed text-[var(--nw-slate)] sm:text-lg">{data.details}</p>
              ) : (
                <BriefBlock brief={data.details} className="mt-5" />
              )}
              {data.overviewBody?.map((copy, index) =>
                typeof copy === 'string' ? (
                  <p key={copy} className="mt-4 text-base leading-relaxed text-[var(--nw-slate)] sm:text-lg">{copy}</p>
                ) : (
                  <BriefBlock key={index} brief={copy} className="nw-brief-follow mt-6" />
                ),
              )}
            </div>
            {/* The highlights keep to their own height and follow the overview down the page, with the page's next step in them. */}
            <aside className="self-start rounded-lg border p-6 lg:sticky lg:top-28" style={{ background: 'var(--nw-cloud-white)', borderColor: 'var(--nw-mist-gray)' }}>
              <div className="flex items-center gap-3">
                <span className="nw-icon-signal h-10 w-10"><Icon size={19} aria-hidden="true" /></span>
                <h3 className="text-lg font-bold text-[var(--nw-current-navy)]">Service highlights</h3>
              </div>
              <CheckList items={data.highlights} dense className="mt-5" />
              <div data-nosnippet="" className="mt-6 flex flex-col gap-3 border-t pt-5 sm:flex-row sm:items-center sm:gap-5 lg:flex-col lg:items-stretch lg:gap-3 xl:flex-row xl:items-center xl:gap-5" style={{ borderColor: 'var(--nw-mist-gray)' }}>
                <Link to="/contact" className="btn-primary">
                  {actionLabel}
                </Link>
                <a href={`tel:${phone.replace(/\D/g, '')}`} className="inline-flex min-h-[44px] items-center gap-2 text-sm font-semibold text-[var(--nw-tide-blue)] transition-colors hover:text-[var(--nw-current-navy)]">
                  <Phone size={16} aria-hidden="true" />
                  <span className="nw-link">{phone}</span>
                </a>
              </div>
              {/* The local pages' breadcrumb skips Services, so this is their way back to the full list. */}
              <div className="mt-5 border-t pt-4" style={{ borderColor: 'var(--nw-mist-gray)' }}>
                <Link to="/services" className="nw-link text-sm font-semibold text-[var(--nw-tide-blue)] transition-colors hover:text-[var(--nw-current-navy)]">
                  See all IT services
                </Link>
              </div>
            </aside>
          </div>
        </Section>

        {data.featureCards?.length ? (
          <Section tone="base">
            <SectionHeading title={data.featureTitle || "What's included"} description={data.featureDescription} />
            <CardGrid cards={data.featureCards} />
          </Section>
        ) : null}

        {/* A long page repeats its one next step here, before the detail. */}
        {data.sections?.length || data.faqs?.length ? <CtaStrip actionLabel={actionLabel} /> : null}

        {data.sections?.map((section, index) => (
          <Section key={section.title} tone={bandTone(firstSection + index)}>
            {section.body?.length && section.cards?.length && !section.body.some((copy) => typeof copy !== 'string' && copy.rates) ? (
              // Paragraphs and their rows side by side from lg, where the paragraphs' other half was empty.
              // The rate list is the exception: it takes the full width, in two columns, with the rows under it.
              // The title sits in the text's column and the two columns are centred on each other, so a
              // short text is not left at the top of a tall list of rows (or the rows at the top of a long text).
              <div className="lg:grid lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:items-center lg:gap-16">
                <div>
                  <SectionHeading title={section.title} description={section.description} />
                  <div className="nw-measure mt-6 space-y-4 text-base leading-relaxed text-[var(--nw-slate)]">
                    {section.body.map((copy, at) => (typeof copy === 'string' ? <p key={copy}>{copy}</p> : <BriefBlock key={at} brief={copy} narrow />))}
                  </div>
                </div>
                <CardGrid cards={section.cards} beside />
              </div>
            ) : (
              <>
                <SectionHeading title={section.title} description={section.description} />
                {section.body?.length ? (
                  // Paragraphs keep the reading measure; a Brief sets its own widths.
                  <div className={`${section.body.every((copy) => typeof copy === 'string') ? 'nw-measure ' : ''}mt-6 space-y-4 text-base leading-relaxed text-[var(--nw-slate)]`}>
                    {section.body.map((copy, at) => (typeof copy === 'string' ? <p key={copy}>{copy}</p> : <BriefBlock key={at} brief={copy} />))}
                  </div>
                ) : null}
                {section.cards?.length ? <CardGrid cards={section.cards} /> : null}
              </>
            )}
            {section.items?.length ? (
              <CheckList items={section.items} ordered={section.ordered} columns={section.ordered ? 1 : 2} className="mt-8 max-w-4xl" />
            ) : null}
            {section.callout ? (
              <aside className="mt-10 max-w-4xl rounded-lg border-l-4 p-6 text-base leading-relaxed text-[var(--nw-mist-gray)]" style={{ background: 'var(--nw-current-navy)', borderColor: 'var(--nw-signal-cyan)' }}>
                {section.callout}
              </aside>
            ) : null}
          </Section>
        ))}

        {data.faqs?.length ? (
          <FaqSection
            title={data.faqTitle}
            items={data.faqs}
            tone={bandTone(faqBand)}
            aside={
              <div className="rounded-lg p-6 lg:sticky lg:top-28" style={{ background: 'var(--nw-current-navy)' }}>
                <p className="nw-display text-xl leading-snug text-[var(--nw-cloud-white)]">Have a question that is not here?</p>
                <p className="mt-2 text-sm leading-relaxed text-[var(--nw-mist-gray)]">Ask the team that would do the work.</p>
                <div className="mt-5 flex flex-col gap-3">
                  <Link to="/contact" className="btn-primary">
                    {actionLabel}
                  </Link>
                  <a href={`tel:${phone.replace(/\D/g, '')}`} className="btn-ghost-dark">
                    <Phone size={16} aria-hidden="true" />
                    {phone}
                  </a>
                </div>
              </div>
            }
          />
        ) : null}
        {data.relatedLinks?.length ? <RelatedLinks title={data.relatedTitle} links={data.relatedLinks} tone={bandTone(relatedBand)} /> : null}

        <CtaBand
          title={data.ctaTitle || `Ready to plan your ${data.name.toLowerCase()}?`}
          description={data.ctaDescription || `Talk with our team about a practical ${data.name.toLowerCase()} plan that supports your next business objective.`}
          actionLabel={actionLabel}
        />
      </main>
      <Footer />
    </div>
  );
}
