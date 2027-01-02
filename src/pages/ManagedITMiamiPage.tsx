import { BarChart3, HardDrive, Headphones, Monitor, RefreshCw, ShieldCheck } from 'lucide-react';
import { ServiceCategoryPage, type FaqItem, type ServiceCategoryPageData } from '../components/brand/ServiceCategoryPage';
import { faq } from '../lib/brief';
import { COMPANY_FACTS } from '../lib/companyFacts';
import { seawallOptionSentence } from '../lib/publishedRates';
import { IT_PAGE_META } from '../lib/routeMeta';
import { servicePageJsonLd } from '../lib/serviceSchema';
import { usePageMeta } from '../lib/usePageMeta';

// Local landing page for "managed IT services Miami" searches, and for the
// IT support, IT services and IT company searches behind them: Miami has one
// page, so it covers both the managed plan and the help desk. The page gives
// the Fort Lauderdale office Miami is served from, and never says where there
// is no office (owner, 2026-12-23). Every statement about the business is one the owner has
// confirmed or the site already makes (docs/geo/fact-sheet.md), and every
// price comes from publishedRates.ts.
const PATH = '/managed-it-services-miami';

const PHONE = '(561) 564-1846';
const EMAIL = 'support@newwaveitfl.com';

// The questions the page shows. The FAQPage node below is built from this
// same list. Each answer is a Brief: the page shows its parts and the node
// states the same parts as text (faq()).
// A question a section already answers under its own heading is not asked again here: the office, the
// cities, on-site visits and how to reach the company ("How does New Wave IT serve Miami from Fort
// Lauderdale?" and the company's rows) and the cost (the section of that name, with the rate list).
const faqs: FaqItem[] = [
  faq('What is a managed service provider?', {
    lead: "An outside company that looks after a business's IT for a recurring fee, usually a set monthly amount, not only when something breaks. Paying per repair instead is known as break-fix.",
  }),
  faq('Is there a long-term contract?', {
    lead: 'No long-term contract is required for managed IT services or IT support.',
    note: 'Ask for the terms in detail during the free IT assessment, before accepting a quote.',
  }),
];

const page: ServiceCategoryPageData = {
  icon: Monitor,
  name: 'Managed IT Services in Miami',
  heroTitle: 'Managed IT services and IT support in Miami',
  description: 'Managed IT services and IT support for Miami businesses from New Wave IT.',
  heroDescription:
    'New Wave IT provides managed IT services and IT support to businesses in Miami and Miami-Dade County from its office in Fort Lauderdale, at published monthly rates.',
  overviewTitle: 'Who provides managed IT services in Miami?',
  details: {
    lead: 'New Wave IT, an IT company and managed IT services provider (MSP), provides managed IT services and IT support to businesses in Miami and the rest of Miami-Dade County.',
  },
  // The company's own facts, once. Where the office is from Miami is the next section's.
  overviewBody: [{ facts: COMPANY_FACTS }],
  highlights: [
    'Managed IT services and IT support',
    'Serves Miami and Miami-Dade County',
    'Staffed office in Fort Lauderdale',
    'Remote support and on-site visits',
    'Published monthly rates, no long-term contract required',
    '24/7 emergency line',
  ],
  // The second header button goes to the price list; the service pages are among the related links.
  seoLink: '/pricing',
  guideLabel: 'See the published rates',
  assessmentLabel: 'Get a free IT assessment',
  featureTitle: 'What do managed IT services in Miami include?',
  featureDescription:
    'Managed IT services from New Wave IT cover six areas of work for a business in Miami.',
  featureCards: [
    { icon: Monitor, title: 'Monitoring and maintenance', description: 'Computers, servers and the network are watched remotely and kept maintained.' },
    { icon: RefreshCw, title: 'Patching', description: 'Operating system and software updates are applied remotely, not left to each employee.' },
    { icon: ShieldCheck, title: 'Endpoint protection', description: `Software that guards against malicious programs runs on each managed computer and server. ${seawallOptionSentence()}` },
    { icon: HardDrive, title: 'Backups and recovery', description: 'Backups are managed, and a recovery plan sets out how data and systems are brought back.' },
    { icon: Headphones, title: 'Help desk', description: 'One place for every employee to take a password, printer or laptop problem.' },
    { icon: BarChart3, title: 'Reporting and planning', description: 'Reports show support activity, trends and investment needs, with quarterly business reviews and a technology roadmap.' },
  ],
  sections: [
    {
      title: 'How does New Wave IT serve Miami from Fort Lauderdale?',
      // The section's two paragraphs as one Brief. The address, "staffed" and the hours are in the
      // overview's company facts; this keeps what the section adds.
      body: [
        {
          lead: 'New Wave IT serves Miami from its Fort Lauderdale office by remote support and on-site visits.',
          facts: [
            { label: 'Office', value: 'In Broward County, which borders Miami-Dade County to the north' },
            { label: 'Contact', value: `${PHONE} or ${EMAIL}` },
            { label: 'Cities', value: 'Including Miami, Coral Gables, Doral, Hialeah, Miami Beach and Aventura' },
            { label: 'Remote', value: 'Monitoring and patching: routine work that reaches a computer in Miami the same way as one in Fort Lauderdale' },
            { label: 'Help desk', value: 'Works remotely first: it fixes what it can through remote support' },
            { label: 'On site', value: 'For equipment that has to be handled, repaired or replaced' },
          ],
        },
      ],
    },
    {
      title: 'What do managed IT services cost in Miami?',
      // The six rates as a list. The assessment and the quote are steps of getting started, below,
      // and the list's own link leads to the pricing page.
      body: [
        {
          lead: 'Managed IT services and IT support are priced at a flat monthly amount per unit, from the published price list.',
          rates: true,
        },
      ],
    },
    {
      title: 'What does IT support cover for a Miami business?',
      body: [
        {
          lead: "Run from New Wave IT's Fort Lauderdale office, IT support covers the day-to-day problems a Miami business's employees run into, from a forgotten password to an email or Microsoft 365 fault.",
          facts: [
            { label: 'Requests', value: 'By phone, email or ticket; every request stays on record as a ticket until solved' },
            { label: 'Help desk', value: 'Included in a managed IT plan' },
          ],
        },
      ],
    },
    {
      title: 'IT for healthcare, family offices and luxury properties',
      body: [
        {
          lead: 'A healthcare practice, family office or luxury property in Miami-Dade County can read the page for its field. All three are linked below.',
          pointsTitle: 'Each page covers',
          points: [
            'Healthcare: EHR and EMR system integration, telehealth platform support',
            'Family offices: secure document management',
            'Luxury residences, resorts, hospitality venues: building automation, guest WiFi',
          ],
        },
      ],
    },
    {
      title: 'How does a Miami business get started?',
      body: ['A Miami business moves its IT to New Wave IT in three steps.'],
      ordered: true,
      items: [
        'A free IT assessment of your systems, support history and risks.',
        'A written quote built from the published rates.',
        'Onboarding to a plan with clear owners and dates, followed by managed support with regular reviews.',
      ],
    },
  ],
  faqs,
  faqTitle: 'Questions about managed IT services in Miami',
  relatedLinks: [
    { label: 'Managed IT services', href: '/service-category/managed-it-services', description: 'The managed plan in full: the transition process and strategic planning.' },
    { label: 'Live IT support', href: '/service-category/live-it-support', description: 'The three support tiers and how a ticket is escalated.' },
    { label: 'Cybersecurity', href: '/service-category/cybersecurity', description: 'Threat detection, vulnerability assessment and security awareness training.' },
    { label: 'Cloud solutions and Microsoft 365', href: '/service-category/cloud-solutions', description: 'Microsoft 365 management and cloud migration planning.' },
    { label: 'Network infrastructure', href: '/service-category/network-infrastructure', description: 'Network design, WiFi, firewalls, and VPN and remote access.' },
    { label: 'IT repair and upgrades', href: '/service-category/it-repair-upgrades', description: 'Diagnostics, repair and upgrades for laptops, desktops and servers.' },
    { label: 'Pricing', href: '/pricing', description: 'Every published monthly rate, with a quote builder.' },
    { label: 'South Florida service areas', href: '/managed-it-services-south-florida', description: 'The three counties served and the cities in each.' },
    { label: 'Managed IT services in Fort Lauderdale', href: '/managed-it-services-fort-lauderdale', description: 'Managed IT in Broward County, where the office is.' },
    { label: 'Managed IT services in West Palm Beach', href: '/managed-it-services-west-palm-beach', description: 'Palm Beach County, also served from Fort Lauderdale.' },
    { label: 'Healthcare IT', href: '/service-category/healthcare', description: 'Medical device networking, secure communication and recovery planning for practices.' },
    { label: 'IT for family offices', href: '/service-category/family-offices', description: 'Access controls, privacy and systems integration for family offices.' },
    { label: 'Technology for luxury properties', href: '/service-category/luxury', description: 'Concierge technology, entertainment systems and guest connectivity.' },
  ],
  ctaTitle: 'Need managed IT services or IT support in Miami?',
  ctaDescription: 'Ask for a free IT assessment of your Miami-Dade business and a written quote built from the published rates.',
};

// Built once: the Service for this page and the FAQPage for the questions above.
const jsonLd = servicePageJsonLd({
  path: PATH,
  name: page.name,
  description:
    "Managed IT services and IT support for Miami and Miami-Dade County businesses from New Wave IT's Fort Lauderdale office: monitoring, patching, backup, endpoint protection and a help desk at published monthly rates.",
  serviceType: 'Managed IT Services',
  areaServed: [
    { '@type': 'City', name: 'Miami' },
    { '@type': 'AdministrativeArea', name: 'Miami-Dade County' },
  ],
  faqs,
});

export default function ManagedITMiamiPage() {
  usePageMeta({ ...IT_PAGE_META[PATH], jsonLd });

  return <ServiceCategoryPage data={page} breadcrumbs={IT_PAGE_META[PATH].breadcrumbs} />;
}
