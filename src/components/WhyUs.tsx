import { Award, CheckCircle2, Clock, Cloud, Lightbulb, Users, type LucideIcon } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useContent } from '../lib/useContent';
import { CheckList } from './brand/CheckList';
import { cmsHeadline } from './brand/cmsHeadline';
import { CurrentField } from './brand/CurrentField';
import { bandGround, bandHairline, isDarkBand, type BandTone } from './brand/bandTone';
import { Ledger, LedgerRow } from './brand/Ledger';
import { SectionHeading } from './brand/SectionHeading';

type FeatureCard = { title: string; desc: string };

const iconList: LucideIcon[] = [Clock, Award, Users, Lightbulb, CheckCircle2, Award];
// The light bands' rows: the same icons, with the sixth its own (the panels repeat the ribbon).
const rowIcons: LucideIcon[] = [Clock, Award, Users, Lightbulb, CheckCircle2, Cloud];

/** The section's title and description when the CMS has none. */
export const WHYUS_DEFAULT_TITLE = 'Built for businesses that need continuity';
export const WHYUS_DEFAULT_DESCRIPTION = 'We do more than resolve tickets. We create a technology relationship that keeps your business moving with confidence.';
/** The button's label when the CMS has none: the words of the homepage hero's button in production (owner, 2027-01-01). */
export const WHYUS_DEFAULT_CTA = 'Get a Free Assessment';

const defaultProofPoints = [
  'No long-term contracts required',
  'Flat-rate transparent pricing',
  'Local South Florida team',
  'Dedicated account manager for every client',
  'Proactive support before issues become disruptions',
];

const defaultCards: FeatureCard[] = [
  { title: '24/7 Service & Monitoring', desc: 'Round-the-clock monitoring and support so issues are identified early and handled with care.' },
  { title: 'Partner-Backed Engineers', desc: 'New Wave IT is a Microsoft and Cisco partner.' },
  { title: 'Dedicated Project Managers', desc: 'Every engagement comes with a dedicated contact keeping timelines and deliverables clear.' },
  { title: 'Strategic Tech Advisors', desc: 'We align technology investments with your business goals for long-term progress.' },
  { title: 'Security & Compliance', desc: 'HIPAA, SOC 2, and industry-specific expertise to help keep data protected and audit-ready.' },
  { title: 'Cloud Migration & Integration', desc: 'Carefully managed transitions to cloud platforms and practical integration with existing tools.' },
];

function readStringList(raw?: string): string[] {
  if (!raw) return defaultProofPoints;
  try {
    const parsed: unknown = JSON.parse(raw);
    return Array.isArray(parsed) && parsed.every((item) => typeof item === 'string') && parsed.length ? parsed : defaultProofPoints;
  } catch {
    return defaultProofPoints;
  }
}

function readFeatureCards(raw?: string): FeatureCard[] {
  if (!raw) return defaultCards;
  try {
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) return defaultCards;
    const valid = parsed.filter(
      (card): card is FeatureCard =>
        typeof card === 'object' && card !== null && typeof card.title === 'string' && typeof card.desc === 'string',
    );
    return valid.length ? [...valid, ...defaultCards.slice(valid.length)] : defaultCards;
  } catch {
    return defaultCards;
  }
}

/**
 * Proof points, feature cards, and how an engagement works. On the home page
 * the CMS headline titles it; on /why-us the page header carries the
 * headline, and the band's own groups take plain titles.
 */
export default function WhyUs({ variant = 'home', tone = 'white' }: { variant?: 'home' | 'page'; tone?: BandTone } = {}) {
  const content = useContent('whyus');
  const dark = isDarkBand(tone);
  const headingTone = dark ? 'dark' : 'light';
  const titleText = dark ? 'text-[var(--nw-cloud-white)]' : 'text-[var(--nw-current-navy)]';
  // Mist Gray at 78% on the dark grounds: about 9:1 on Current Navy, more on Deep Current.
  const bodyText = dark ? 'text-[rgba(232,239,241,0.78)]' : 'text-[var(--nw-slate)]';
  const proofPoints = readStringList(content.proof_points);
  const cards = readFeatureCards(content.feature_cards);
  const steps = [
    {
      title: content.how_step1_title || 'Assessment',
      description: content.how_step1_desc || 'We learn how your team works, review the environment, and identify practical priorities.',
    },
    {
      title: content.how_step2_title || 'Planning',
      description: content.how_step2_desc || 'Together we build a clear technology roadmap aligned to business outcomes.',
    },
    {
      title: content.how_step3_title || 'Implementation & Support',
      description: content.how_step3_desc || 'We deliver the plan and remain accountable as your day-to-day technology partner.',
    },
  ];

  return (
    <section
      id="why-us"
      className={`relative z-10 border-t py-16 sm:py-20 ${dark ? 'overflow-hidden' : ''} ${bandGround(tone)}`}
      style={{ borderColor: bandHairline(tone) }}
    >
      {/* The footer's faint currents, so the dark homepage carries the hero's lines between the two. */}
      {dark ? (
        <CurrentField density="standard" tone="dark" className="pointer-events-none absolute inset-0 h-full w-full opacity-40" />
      ) : null}
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-2 lg:gap-16">
          {/* The list is shorter than the six cards beside it, so it stays in view while they scroll past. */}
          <div className="lg:sticky lg:top-28 lg:self-start">
            {variant === 'home' ? (
              <SectionHeading
                tone={headingTone}
                title={cmsHeadline(content, WHYUS_DEFAULT_TITLE)}
                description={content.subheadline || WHYUS_DEFAULT_DESCRIPTION}
              />
            ) : (
              <SectionHeading tone={headingTone} title="What you can expect" />
            )}

            <CheckList items={proofPoints} tone={headingTone} className="mt-8" />

            {variant === 'home' ? (
              <Link to="/contact" className="btn-primary mt-8">
                {content.cta_label || WHYUS_DEFAULT_CTA}
              </Link>
            ) : null}
          </div>

          {/* The homepage's dark bands keep their framed panels; a light band lists the same items as rows. */}
          {dark ? (
            <div className="grid gap-4 sm:grid-cols-2">
              {cards.map((feature, index) => {
                const Icon = iconList[index % iconList.length];
                return (
                  <article key={feature.title} className="nw-panel-dark rounded-lg p-5">
                    <span className="nw-icon-signal h-10 w-10 text-[var(--nw-signal-cyan)]">
                      <Icon size={19} aria-hidden="true" />
                    </span>
                    <h3 className={`mt-5 font-bold ${titleText}`}>{feature.title}</h3>
                    <p className={`mt-2 text-sm leading-relaxed ${bodyText}`}>{feature.desc}</p>
                  </article>
                );
              })}
            </div>
          ) : (
            <Ledger>
              {cards.map((feature, index) => (
                <LedgerRow key={feature.title} layout="stacked" icon={rowIcons[index % rowIcons.length]} title={feature.title} description={feature.desc} />
              ))}
            </Ledger>
          )}
        </div>

        <div className="mt-16 border-t pt-12" style={{ borderColor: bandHairline(tone) }}>
          <SectionHeading
            tone={headingTone}
            title={content.how_it_works_title || 'How it works'}
            description={content.how_it_works_desc || 'A straightforward engagement from first conversation through continuous support.'}
          />
          {dark ? (
            <ol className="mt-10 grid gap-4 md:grid-cols-3">
              {steps.map((step, index) => (
                <li key={step.title} className="nw-panel-dark rounded-lg p-6">
                  <span className="nw-display flex h-9 w-9 items-center justify-center rounded-full text-sm text-[var(--nw-deep-current)]" style={{ background: 'var(--nw-signal-cyan)' }} aria-hidden="true">
                    {index + 1}
                  </span>
                  <h3 className={`mt-5 text-lg font-bold ${titleText}`}>{step.title}</h3>
                  <p className={`mt-3 text-sm leading-relaxed ${bodyText}`}>{step.description}</p>
                </li>
              ))}
            </ol>
          ) : (
            <Ledger as="ol" className="mt-10">
              {steps.map((step, index) => (
                <LedgerRow key={step.title} as="li" step={index + 1} title={step.title} description={step.description} />
              ))}
            </Ledger>
          )}
        </div>
      </div>
    </section>
  );
}
