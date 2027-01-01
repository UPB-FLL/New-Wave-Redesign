import { Globe, Headphones, MapPin, Monitor, Shield } from 'lucide-react';
import { ServiceCategoryPage, type FaqItem, type ServiceCategoryPageData } from '../components/brand/ServiceCategoryPage';
import { faq } from '../lib/brief';
import { COMPANY_FACTS, OFFICE_ADDRESS } from '../lib/companyFacts';
import { PUBLISHED_RATES, seawallOptionSentence, type RateKey, usd } from '../lib/publishedRates';
import { IT_PAGE_META } from '../lib/routeMeta';
import { servicePageJsonLd } from '../lib/serviceSchema';
import { usePageMeta } from '../lib/usePageMeta';

// Local landing page for "IT support Fort Lauderdale": the help desk, devices
// and on-site visits. Monitoring, patching and backup are the subject of
// /managed-it-services-fort-lauderdale, which this page links to. It states
// only what the owner has confirmed or the site already says
// (docs/geo/fact-sheet.md), and every price comes from publishedRates.ts.
const PATH = '/it-support-fort-lauderdale';

/** "$105 per computer or device": a rate with its unit, as the price list states it. */
const rate = (key: RateKey) => `${usd(PUBLISHED_RATES[key].dollars)} per ${PUBLISHED_RATES[key].per}`;

// The Broward County cities the copy names, in the order it has always named them.
const BROWARD_CITIES = ['Fort Lauderdale', 'Hollywood', 'Pompano Beach', 'Coral Springs', 'Plantation', 'Pembroke Pines'];

// One list for the page and for its FAQPage node. Each answer is a Brief: the page shows its parts
// and the node states the same parts as text (faq()), so the two cannot differ.
const faqs: FaqItem[] = [
  faq('Does New Wave IT have an office in Fort Lauderdale?', {
    lead: `Yes. New Wave IT's staffed office is at ${OFFICE_ADDRESS}, in Broward County.`,
  }),
  faq('Which parts of Broward County does New Wave IT cover?', {
    lead: 'New Wave IT covers Broward County from its office in Fort Lauderdale, remotely and by on-site visit.',
    pointsTitle: 'Cities it serves in the county include',
    points: BROWARD_CITIES,
  }),
  faq('Does New Wave IT price per user or per device?', {
    lead: `Both. The published price list has ${rate('computer')} and ${rate('user')}, each per month.`,
    note: 'All six rates are under "How much does IT support cost in Fort Lauderdale?" above.',
  }),
  faq('Is there a long-term contract?', {
    lead: 'No long-term contract is required. Pricing is flat and monthly, at published rates per computer, user account, server and location.',
    note: 'A free IT assessment comes first, then a written quote built from those rates.',
  }),
  faq("What are New Wave IT's office hours in Fort Lauderdale, and what happens after hours?", {
    lead: 'Monday to Friday, 8am to 6pm, with a 24/7 emergency line outside those hours.',
    pointsTitle: 'Reach the help desk by',
    points: ['Phone at (561) 564-1846', 'Email at support@newwaveitfl.com', 'Ticket'],
  }),
  faq('Does New Wave IT come on site in Fort Lauderdale?', {
    lead: 'Yes, in Fort Lauderdale and across Broward County, from its Fort Lauderdale office.',
    note: 'A technician comes when a problem needs hands on the hardware, such as a laptop, desktop or server to repair or replace.',
  }),
  faq('How is IT support different from managed IT services?', {
    lead: 'IT support is the day-to-day help staff ask for. Managed IT services add work that happens without a request.',
    facts: [
      { label: 'IT support', value: 'A help desk, repairs and on-site visits' },
      { label: 'Managed IT', value: 'Adds monitoring, routine maintenance and managed backups, so problems are found early' },
    ],
    note: 'New Wave IT provides both.',
  }),
];

const page: ServiceCategoryPageData = {
  icon: Headphones,
  name: 'IT Support in Fort Lauderdale',
  heroTitle: 'IT support and help desk in Fort Lauderdale',
  description: 'Help desk, remote support and on-site visits for Fort Lauderdale businesses from New Wave IT.',
  heroDescription:
    'New Wave IT is an IT company with a staffed office in Fort Lauderdale. Its help desk serves Broward County businesses by phone, email and ticket, with remote support, on-site visits and published monthly rates.',
  overviewTitle: 'Who provides IT support in Fort Lauderdale?',
  details: {
    lead: 'New Wave IT provides IT support for businesses in Fort Lauderdale from a staffed office in the city. It is an IT company and managed service provider.',
    pointsTitle: "How a client's staff get help",
    points: ['Help desk by phone, email or ticket', 'Remote support for problems fixable remotely', 'Technician visit when the hardware needs attention'],
    note: 'Fort Lauderdale is in Broward County.',
  },
  overviewBody: [{ facts: COMPANY_FACTS }],
  highlights: [
    'Help desk by phone, email and ticket',
    'Remote support and on-site visits',
    'Staffed office in Fort Lauderdale',
    'Office hours Monday to Friday, 8am to 6pm',
    '24/7 emergency line',
    'Published monthly rates, no long-term contract required',
  ],
  seoLink: '/pricing',
  guideLabel: 'See the published rates',
  assessmentLabel: 'Get a free IT assessment',
  featureTitle: 'What does IT support cover?',
  featureDescription: 'IT support from New Wave IT covers the day-to-day problems of the people and devices in an office.',
  featureCards: [
    { icon: Headphones, title: 'Help desk', description: 'Password resets, email and Microsoft 365 problems, printers, and the everyday questions that stop work.' },
    { icon: Globe, title: 'Remote support', description: 'Secure remote assistance for the problems that can be fixed without a visit.' },
    { icon: MapPin, title: 'On-site visits', description: 'A technician comes to the office when a problem needs hands on the hardware.' },
    { icon: Monitor, title: 'Devices and repair', description: 'Laptops, desktops, and servers diagnosed, repaired, upgraded, or replaced.' },
    { icon: Shield, title: 'Security basics', description: `Endpoint protection, patching and email filtering on the devices New Wave IT supports. ${seawallOptionSentence()}` },
  ],
  sections: [
    {
      title: 'How a support request is handled',
      body: [
        {
          lead: "A support request starts with a phone call, an email or a ticket from a client's staff, and is tracked as a ticket until resolved.",
          facts: [
            { label: 'First tier', value: 'Everyday problems such as password resets, software installation and routine troubleshooting' },
            { label: 'Second tier', value: 'Network issues, server problems and work that needs deeper diagnosis' },
            { label: 'Senior level', value: 'Critical outages, security incidents and infrastructure changes' },
          ],
          note: 'Critical issues are prioritized ahead of routine requests.',
        },
      ],
    },
    {
      title: 'How much does IT support cost in Fort Lauderdale?',
      // The rates as a list, above the three price cards the local pages share.
      body: [
        {
          lead: 'A flat monthly rate per unit, with no long-term contract required.',
          rates: true,
          note: 'A written quote is built from these rates after a free IT assessment. The pricing page has the full price list and a quote builder.',
        },
      ],
    },
    {
      title: 'Where New Wave IT works in Broward County',
      body: [
        {
          lead: "On-site visits across Broward County come from New Wave IT's staffed office in Fort Lauderdale's Progresso Village.",
          pointsTitle: 'Cities visited include',
          points: BROWARD_CITIES,
          facts: [
            { label: 'Office', value: OFFICE_ADDRESS },
            { label: 'Phone', value: '(561) 564-1846' },
          ],
        },
      ],
    },
    {
      title: 'IT support by industry',
      body: [
        {
          lead: 'Healthcare practices and family offices carry extra day-to-day support requirements. Each has an industry page, linked below.',
          facts: [
            { label: 'Healthcare', value: 'Includes secure patient data management and EHR integration' },
            { label: 'Family offices', value: 'Centers on protecting sensitive financial data' },
          ],
        },
      ],
    },
    {
      title: 'How getting started works',
      ordered: true,
      items: [
        'A free IT assessment of your devices, accounts, and the problems your staff report most.',
        'A written quote built from the published rates, with no long-term contract required.',
        'Onboarding: New Wave IT takes over support and your staff get one number to call.',
      ],
    },
  ],
  faqs,
  faqTitle: 'Questions about IT support in Fort Lauderdale',
  relatedLinks: [
    { label: 'Managed IT services in Fort Lauderdale', href: '/managed-it-services-fort-lauderdale', description: 'Monitoring, patching, backup and planning for Fort Lauderdale offices.' },
    { label: 'Live IT support', href: '/service-category/live-it-support', description: 'Support tiers, ticket tracking and escalation in more detail.' },
    { label: 'IT repair and upgrades', href: '/service-category/it-repair-upgrades', description: 'When to repair a computer and when to replace it.' },
    { label: 'Cloud solutions and Microsoft 365', href: '/service-category/cloud-solutions', description: 'Cloud migration, Microsoft 365 and hybrid environments.' },
    { label: 'Network infrastructure', href: '/service-category/network-infrastructure', description: 'Office network design, WiFi, and VPN and remote access.' },
    { label: 'Cybersecurity', href: '/service-category/cybersecurity', description: 'Threat detection and response, beyond the security basics.' },
    { label: 'Pricing', href: '/pricing', description: 'The published price list and a quote builder.' },
    { label: 'South Florida service areas', href: '/managed-it-services-south-florida', description: 'Cities served in Broward, Miami-Dade and Palm Beach counties.' },
    { label: 'IT support in Boca Raton', href: '/it-support-boca-raton', description: 'The same service for south Palm Beach County.' },
    { label: 'Healthcare IT', href: '/service-category/healthcare', description: 'IT for medical practices and their patient data.' },
    { label: 'IT for family offices', href: '/service-category/family-offices', description: 'IT for offices that manage private financial data.' },
  ],
  ctaTitle: 'Need IT support in Fort Lauderdale?',
  ctaDescription: 'Start with a free IT assessment, or call the Fort Lauderdale office.',
};

// The Service and FAQPage nodes: written into the raw HTML at build time and by usePageMeta at runtime.
const jsonLd = servicePageJsonLd({
  path: PATH,
  name: page.name,
  description: 'Help desk, remote support and on-site visits for businesses in Fort Lauderdale and Broward County, at published monthly rates.',
  serviceType: 'IT Support',
  areaServed: [
    { '@type': 'City', name: 'Fort Lauderdale' },
    { '@type': 'AdministrativeArea', name: 'Broward County' },
  ],
  faqs,
});

export default function ITSupportFortLauderdalePage() {
  usePageMeta({ ...IT_PAGE_META[PATH], jsonLd });

  return <ServiceCategoryPage data={page} breadcrumbs={IT_PAGE_META[PATH].breadcrumbs} />;
}
