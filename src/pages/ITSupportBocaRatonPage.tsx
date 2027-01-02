import { Cloud, Headphones, Monitor, Network, Shield, Wrench } from 'lucide-react';
import { ServiceCategoryPage, type FaqItem, type ServiceCategoryPageData } from '../components/brand/ServiceCategoryPage';
import { faq } from '../lib/brief';
import { COMPANY_FACTS } from '../lib/companyFacts';
import { IT_PAGE_META } from '../lib/routeMeta';
import { servicePageJsonLd } from '../lib/serviceSchema';
import { usePageMeta } from '../lib/usePageMeta';

// Local landing page for "IT support", "IT services" and "IT company" searches
// in Boca Raton, where those outrank "managed IT services"; managed IT is the
// page's second subject. It covers the south of Palm Beach County (Boca Raton,
// Delray Beach, Boynton Beach) and leaves the rest of the county to
// /managed-it-services-west-palm-beach. The page gives the Fort
// Lauderdale office the county is served from, and never says where there is
// no office (owner, 2026-12-23). Every statement
// about the business is one the owner has confirmed or the site already makes
// (docs/geo/fact-sheet.md), and every price comes from publishedRates.ts.
const PATH = '/it-support-boca-raton';

const PHONE = '(561) 564-1846';
const EMAIL = 'support@newwaveitfl.com';

// Shown on the page and handed to the FAQPage node. Each answer is a Brief: the page shows its
// parts and the node states the same parts as text (faq()).
// A question a section already answers under its own heading is not asked again here: the office (the
// overview), the parts of Palm Beach County ("Where New Wave IT works in Palm Beach County") and the
// rates, per user and per device (the cost section, which holds the rate list).
const faqs: FaqItem[] = [
  faq('Does New Wave IT come on site in Boca Raton?', {
    lead: 'Yes. On-site visits to businesses in Boca Raton are made from its office in Fort Lauderdale, for work that needs hands on the equipment; problems that can be fixed without touching the hardware are handled remotely.',
  }),
  faq('What is IT support?', {
    lead: "IT support keeps a business's computers, accounts and network working and helps staff when something goes wrong.",
    note: "New Wave IT's help desk handles requests such as password resets, software installation and routine troubleshooting, and escalates network, server and security problems to more senior engineers.",
  }),
  faq("What are New Wave IT's hours, and what happens after hours?", {
    lead: 'Monday to Friday, 8am to 6pm, with a 24/7 emergency line for urgent problems outside those hours. Staff reach the help desk by phone, by email or by ticket.',
  }),
  faq('Is there a long-term contract?', {
    lead: 'No long-term contract is required for IT support or managed IT services.',
    note: 'The monthly amount is set out in a written quote before onboarding starts.',
  }),
];

const page: ServiceCategoryPageData = {
  icon: Headphones,
  name: 'IT Support in Boca Raton',
  heroTitle: 'IT support and managed IT services in Boca Raton',
  description: 'IT support, IT services and managed IT for Boca Raton businesses from New Wave IT.',
  heroDescription:
    'New Wave IT is an IT company that supports businesses in Boca Raton and the south of Palm Beach County. Its help desk, remote support and on-site visits are run from an office in Fort Lauderdale, at published monthly rates.',
  overviewTitle: 'Who provides IT support in Boca Raton?',
  details: {
    lead: 'New Wave IT, an IT company and managed service provider (MSP), provides IT support for businesses in Boca Raton, a city in the south of Palm Beach County.',
  },
  // The company's own facts, once, and the one this page adds: where the office is from Boca Raton.
  overviewBody: [
    {
      facts: COMPANY_FACTS,
      note: 'The office is in Broward County, the county next to Palm Beach County.',
    },
  ],
  highlights: [
    'IT support for Boca Raton, Delray Beach and Boynton Beach',
    'Help desk by phone, email and ticket',
    'Remote support and on-site visits from Fort Lauderdale',
    'Office hours Monday to Friday, 8am to 6pm',
    '24/7 emergency line',
    'Published monthly rates, no long-term contract required',
  ],
  seoLink: '/pricing',
  guideLabel: 'See the published rates',
  assessmentLabel: 'Get a free IT assessment',
  featureTitle: 'What IT services does New Wave IT provide in Boca Raton?',
  featureDescription: 'New Wave IT provides six IT services to businesses in Boca Raton.',
  featureCards: [
    { icon: Headphones, title: 'IT support and help desk', description: 'Password resets, software installation and everyday troubleshooting, by remote support or on site.' },
    { icon: Monitor, title: 'Managed IT services', description: 'Monitoring, patching, backup management and user support for a flat monthly amount.' },
    { icon: Shield, title: 'Cybersecurity', description: 'Threat detection and response, endpoint protection and security awareness training for staff.' },
    { icon: Cloud, title: 'Cloud solutions and Microsoft 365', description: 'Cloud migration, Microsoft 365 management and support for hybrid environments.' },
    { icon: Network, title: 'Network infrastructure', description: 'Network design and installation, WiFi, and VPN and remote access.' },
    { icon: Wrench, title: 'IT repair and upgrades', description: 'Hardware diagnostics, component replacement and upgrades for laptops, desktops and servers.' },
  ],
  sections: [
    {
      title: 'What do managed IT services add to IT support?',
      body: [
        {
          lead: 'Managed IT services add ongoing care of the systems themselves, with recovery planning and strategic planning for IT growth, to the help desk that IT support provides. New Wave IT provides both to businesses in Boca Raton.',
          facts: [
            { label: 'IT support', value: 'A member of staff reports a problem' },
            { label: 'Managed IT', value: 'The provider looks for problems before anyone reports one' },
          ],
          note: 'Monitoring and patching are remote work, carried out from Fort Lauderdale.',
        },
      ],
    },
    {
      title: 'How much does IT support cost in Boca Raton?',
      // The six rates as a list. The contract has a question, the assessment and the quote are steps
      // of getting started, and the list's own link leads to the pricing page.
      body: [
        {
          lead: 'IT support is priced per unit, per month, from the published price list.',
          rates: true,
        },
      ],
    },
    {
      title: 'Where New Wave IT works in Palm Beach County',
      // The address, the office hours and the emergency line are in the overview's company facts;
      // this keeps what the section adds.
      body: [
        {
          lead: 'New Wave IT serves the south of Palm Beach County, including Boca Raton, Delray Beach and Boynton Beach, from its office in Fort Lauderdale.',
          facts: [
            { label: 'Phone', value: PHONE },
            { label: 'Email', value: EMAIL },
          ],
          note: 'West Palm Beach, further north, and the rest of Palm Beach County have their own page, linked below.',
        },
      ],
    },
    {
      title: 'Industry pages for medical practices and family offices',
      body: [
        {
          lead: 'A Boca Raton medical practice or family office has its own industry page. Both are linked below.',
          pointsTitle: 'Each page covers',
          points: [
            'Healthcare: support for EHR and EMR systems',
            'Healthcare: telehealth platforms and medical device networking',
            'Family offices: secure document management',
            'Family offices: wealth management and accounting systems integration',
          ],
        },
      ],
    },
    {
      // The getting-started steps the local pages share.
      title: 'How getting started works',
      ordered: true,
      items: [
        'A free IT assessment of your devices, accounts, and the problems your staff report most.',
        'A written quote built from the published rates.',
        'Onboarding: New Wave IT takes over support and your staff get one number to call.',
      ],
    },
  ],
  faqs,
  faqTitle: 'Questions about IT support in Boca Raton',
  relatedLinks: [
    { label: 'Managed IT services in West Palm Beach', href: '/managed-it-services-west-palm-beach', description: 'For West Palm Beach and the rest of Palm Beach County.' },
    { label: 'IT support in Fort Lauderdale', href: '/it-support-fort-lauderdale', description: 'The same help desk, in the city where New Wave IT has its office.' },
    { label: 'South Florida service areas', href: '/managed-it-services-south-florida', description: 'The three counties New Wave IT serves, with the cities in each.' },
    { label: 'Live IT support', href: '/service-category/live-it-support', description: 'Help desk tiers, ticket tracking and escalation.' },
    { label: 'Managed IT services', href: '/service-category/managed-it-services', description: 'Monitoring, patching, backup and planning as one monthly service.' },
    { label: 'Cybersecurity', href: '/service-category/cybersecurity', description: 'Threat detection and response, endpoint protection and staff training.' },
    { label: 'Cloud solutions and Microsoft 365', href: '/service-category/cloud-solutions', description: 'Cloud migration planning and Microsoft 365 management.' },
    { label: 'Network infrastructure', href: '/service-category/network-infrastructure', description: 'Cabling, WiFi, firewalls, and VPN and remote access.' },
    { label: 'IT repair and upgrades', href: '/service-category/it-repair-upgrades', description: 'Repair, upgrade or replacement of business computers and servers.' },
    { label: 'Pricing', href: '/pricing', description: 'Every published monthly rate in one table, with a quote builder.' },
    { label: 'Healthcare IT', href: '/service-category/healthcare', description: 'EHR support, telehealth and medical device networking.' },
    { label: 'IT for family offices', href: '/service-category/family-offices', description: 'Document security and systems integration.' },
  ],
  ctaTitle: 'Need IT support in Boca Raton?',
  ctaDescription: "Start with a free IT assessment, or call New Wave IT's office in Fort Lauderdale.",
};

// The Service and FAQPage nodes: written into the raw HTML at build time and by usePageMeta at runtime.
const jsonLd = servicePageJsonLd({
  path: PATH,
  name: page.name,
  description:
    "IT support, help desk and managed IT services for businesses in Boca Raton and the south of Palm Beach County, delivered by remote support and on-site visits from New Wave IT's Fort Lauderdale office at published monthly rates.",
  serviceType: 'IT Support',
  areaServed: [
    { '@type': 'City', name: 'Boca Raton' },
    { '@type': 'City', name: 'Delray Beach' },
    { '@type': 'City', name: 'Boynton Beach' },
    { '@type': 'AdministrativeArea', name: 'Palm Beach County' },
  ],
  faqs,
});

export default function ITSupportBocaRatonPage() {
  usePageMeta({ ...IT_PAGE_META[PATH], jsonLd });

  return <ServiceCategoryPage data={page} breadcrumbs={IT_PAGE_META[PATH].breadcrumbs} />;
}
