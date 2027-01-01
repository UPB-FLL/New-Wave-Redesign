import { Monitor } from 'lucide-react';
import { ServiceCategoryPage, type FaqItem, type ServiceCategoryPageData } from '../components/brand/ServiceCategoryPage';
import { faq } from '../lib/brief';
import { OFFICE_ADDRESS } from '../lib/companyFacts';
import { IT_PAGE_META } from '../lib/routeMeta';
import { servicePageJsonLd } from '../lib/serviceSchema';
import { usePageMeta } from '../lib/usePageMeta';

// Local landing page for "managed IT services West Palm Beach" searches. It
// gives the Fort Lauderdale office the county is served from, and never says
// where there is no office (owner, 2026-12-23). Every statement about the business is
// one the owner has confirmed or the site already makes
// (docs/geo/fact-sheet.md), and every price is the rate list's (publishedRates.ts).
const PATH = '/managed-it-services-west-palm-beach';

const PHONE = '(561) 564-1846';
const EMAIL = 'support@newwaveitfl.com';

// Shown on the page and handed to the FAQPage node. Each answer is a Brief: the page shows its
// parts and the node states the same parts as text (faq()).
const faqs: FaqItem[] = [
  faq('Where is the New Wave IT office that serves West Palm Beach?', {
    lead: `At ${OFFICE_ADDRESS}, in Broward County.`,
    note: 'It serves businesses in West Palm Beach and across Palm Beach County by remote support and on-site visits.',
  }),
  faq('Which parts of Palm Beach County does New Wave IT cover?', {
    lead: 'Its service area includes Palm Beach County, with Broward and Miami-Dade counties, all served from the office in Fort Lauderdale.',
    facts: [
      { label: 'This page', value: 'West Palm Beach, Palm Beach Gardens and Jupiter' },
      { label: 'Other page', value: 'IT support in Boca Raton, Delray Beach and Boynton Beach' },
    ],
  }),
  faq('Is there a long-term contract?', {
    lead: 'No long-term contract is required for managed IT services or IT support. Pricing is flat and monthly, built from the published per-unit rates.',
    note: 'The first step is a free IT assessment, followed by a written quote.',
  }),
  faq('How does a West Palm Beach business reach New Wave IT, and what are its hours?', {
    lead: 'By phone, by email or by opening a ticket.',
    facts: [
      { label: 'Phone', value: PHONE },
      { label: 'Email', value: EMAIL },
      { label: 'Hours', value: 'Monday to Friday, 8am to 6pm' },
      { label: 'After hours', value: 'A 24/7 emergency line' },
    ],
  }),
];

const page: ServiceCategoryPageData = {
  icon: Monitor,
  name: 'Managed IT Services in West Palm Beach',
  heroTitle: 'Managed IT services and IT support in West Palm Beach',
  description: 'Managed IT services and IT support for West Palm Beach businesses from New Wave IT.',
  heroDescription:
    'New Wave IT provides managed IT services and IT support for businesses in West Palm Beach and Palm Beach County. Service comes from its office in Fort Lauderdale, by remote support and on-site visits.',
  overviewTitle: 'Who provides managed IT services in West Palm Beach?',
  // This page has never named the partners or the engineers, so it states its own company facts
  // and not the shared COMPANY_FACTS rows.
  details: {
    lead: 'New Wave IT provides managed IT services and IT support for businesses in West Palm Beach and elsewhere in Palm Beach County, including Palm Beach Gardens and Jupiter.',
    pointsTitle: 'How the work is done',
    points: ['Remote monitoring and patching', 'A help desk for requests from every user', 'On-site visits for problems that need hands on hardware'],
    facts: [
      { label: 'Company', value: 'A managed IT services provider (MSP) and IT company, founded in 2022, with a team of 5 to 10 people' },
      { label: 'Office', value: `Staffed office at ${OFFICE_ADDRESS}, in Broward County` },
      { label: 'Serves', value: 'Palm Beach County, by remote support and on-site visits' },
      { label: 'Hours', value: 'Monday to Friday, 8am to 6pm, with a 24/7 emergency line for urgent problems' },
      { label: 'Price', value: 'A flat monthly amount built from published per-unit rates' },
    ],
  },
  highlights: [
    'Managed IT services and IT support',
    'Serves West Palm Beach and Palm Beach County',
    'Staffed office in Fort Lauderdale',
    'Remote support and on-site visits',
    '24/7 emergency line',
    'Published monthly rates, no long-term contract required',
  ],
  seoLink: '/pricing',
  guideLabel: 'See the published rates',
  assessmentLabel: 'Get a free IT assessment',
  sections: [
    {
      title: 'What do managed IT services cost in West Palm Beach?',
      // The six rates as a list, then the price block the local pages share.
      body: [
        {
          lead: 'Managed IT services are priced per unit, per month, from the published price list, with no long-term contract required.',
          rates: true,
          note: 'After a free IT assessment, a written quote is built from these rates. The pricing page has the full list and a quote builder.',
        },
      ],
    },
    {
      title: 'How getting started works',
      ordered: true,
      items: [
        'A free IT assessment of your systems, support history and risks.',
        'A written quote built from the published rates.',
        'Onboarding to a plan with clear owners and dates, followed by managed support with regular reviews.',
      ],
    },
  ],
  faqs,
  faqTitle: 'Questions about managed IT services in West Palm Beach',
  relatedLinks: [
    { label: 'South Florida service areas', href: '/managed-it-services-south-florida', description: 'Every county and city New Wave IT serves, with a page for each area.' },
    { label: 'IT support in Boca Raton', href: '/it-support-boca-raton', description: 'The south of Palm Beach County: Boca Raton, Delray Beach and Boynton Beach.' },
    { label: 'Managed IT services in Fort Lauderdale', href: '/managed-it-services-fort-lauderdale', description: 'The managed plan described in full, from the county where the office is.' },
    { label: 'Managed IT services', href: '/service-category/managed-it-services', description: 'Monitoring, patching, backups, the help desk and planning.' },
    { label: 'Live IT support', href: '/service-category/live-it-support', description: 'How a support request is handled and escalated.' },
    { label: 'Cybersecurity', href: '/service-category/cybersecurity', description: 'Threat monitoring, endpoint protection and incident response.' },
    { label: 'Cloud solutions and Microsoft 365', href: '/service-category/cloud-solutions', description: 'Microsoft 365 and cloud migration.' },
    { label: 'Pricing', href: '/pricing', description: 'The full published price list.' },
  ],
  ctaTitle: 'Need managed IT services in West Palm Beach?',
  ctaDescription: 'Start with a free IT assessment and a written quote built from the published rates.',
};

// The Service and FAQPage nodes: written into the raw HTML at build time and by usePageMeta at runtime.
const jsonLd = servicePageJsonLd({
  path: PATH,
  name: page.name,
  description:
    "Managed IT services and IT support for West Palm Beach and Palm Beach County businesses from New Wave IT's Fort Lauderdale office, at published monthly rates.",
  serviceType: 'Managed IT Services',
  areaServed: [
    { '@type': 'City', name: 'West Palm Beach' },
    { '@type': 'AdministrativeArea', name: 'Palm Beach County' },
  ],
  faqs,
});

export default function ManagedITWestPalmBeachPage() {
  usePageMeta({ ...IT_PAGE_META[PATH], jsonLd });

  return <ServiceCategoryPage data={page} breadcrumbs={IT_PAGE_META[PATH].breadcrumbs} />;
}
