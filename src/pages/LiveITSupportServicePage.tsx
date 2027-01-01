import { Award, Clock, Globe, Headphones, MessageSquare, Zap } from 'lucide-react';
import { ServiceCategoryPage, type ServiceCategoryPageData } from '../components/brand/ServiceCategoryPage';
import { faq } from '../lib/brief';
import { COMPANY_FACTS, COUNTIES_SERVED, OFFICE_ADDRESS } from '../lib/companyFacts';
import { PUBLISHED_RATES, usd, type RateKey } from '../lib/publishedRates';
import { IT_PAGE_META } from '../lib/routeMeta';
import { servicePageJsonLd } from '../lib/serviceSchema';
import type { FaqItem } from '../lib/structuredData';
import { usePageMeta } from '../lib/usePageMeta';

// Prices in prose come from the published rates, so a price change is one edit.
const rate = (key: RateKey) => `${usd(PUBLISHED_RATES[key].dollars)} per ${PUBLISHED_RATES[key].per}`;

// Shown on the page and marked up as its FAQPage: one list, so the two cannot differ. Each answer is
// a Brief: the page shows its parts and the node states the same parts as text (faq()).
const faqs: FaqItem[] = [
  faq('What does an IT help desk do?', {
    lead: 'An IT help desk is the single point of contact staff use when technology stops them from working.',
    pointsTitle: 'With each request',
    steps: true,
    points: ['Records it as a ticket', 'Resolves what it can', 'Escalates to more senior engineers or an on-site visit'],
  }),
  faq('What is included in New Wave IT\'s live IT support?', {
    lead: 'A help desk reached by phone, email, chat or in person, with remote and on-site support.',
    pointsTitle: 'Also included',
    points: [
      'Ticket tracking with escalation management',
      'A knowledge base',
      'Executive reporting',
      'Dedicated account management with priority routing',
      'Priority handling for critical issues',
    ],
  }),
  // The page has no pricing section, so the six rates are listed here.
  faq('How much does IT support cost?', {
    lead: 'IT support is quoted in writing from the published monthly rates after a free IT assessment, with no long-term contract required.',
    rates: true,
  }),
  faq('Is IT support remote or on site?', {
    lead: 'Both.',
    facts: [
      { label: 'Remote', value: 'Common issues, through secure remote assistance' },
      { label: 'On site', value: 'A technician, when the work needs hands-on attention, such as hardware, facilities or complex changes' },
      { label: 'Visits', value: `From the Fort Lauderdale office to businesses in ${COUNTIES_SERVED}` },
    ],
  }),
  faq('Which areas does New Wave IT serve?', {
    lead: `Businesses in ${COUNTIES_SERVED}, supported remotely and by on-site visits.`,
    facts: [
      { label: 'Cities', value: 'Including Fort Lauderdale, Miami, Boca Raton and West Palm Beach' },
      { label: 'On site', value: `Visits come from the office at ${OFFICE_ADDRESS}` },
    ],
  }),
  faq('What are New Wave IT\'s support hours?', {
    lead: 'Office hours are Monday to Friday, 8am to 6pm, with a 24/7 emergency line.',
    facts: [
      { label: 'Phone', value: '(561) 564-1846, the right choice for an urgent problem' },
      { label: 'Email', value: 'support@newwaveitfl.com, for requests that need context or documentation' },
    ],
  }),
  faq('How do I get started with IT support from New Wave IT?', {
    lead: 'Start with a free IT assessment of your devices, your accounts and the problems your staff report most.',
    pointsTitle: 'Then',
    steps: true,
    points: ['A written quote built from the published rates', 'Your acceptance of the quote', 'Onboarding onto New Wave IT\'s help desk'],
  }),
];

const service: ServiceCategoryPageData = {
  icon: Headphones,
  name: 'Live IT Support',
  heroTitle: 'Support that keeps work moving',
  description: 'Around-the-clock technical support from dedicated engineers.',
  heroDescription: 'Reach a practical support team by phone, email, chat, or on-site when the work calls for it.',
  overviewTitle: 'What does business IT support cover?',
  details: {
    lead: 'Business IT support covers the technical problems that keep a company\'s staff from working, from one person who cannot sign in to an office that has lost its network.',
    pointsTitle: 'New Wave IT, a managed IT services provider',
    points: [
      'Runs a live help desk for South Florida businesses',
      'Works on requests remotely where it can',
      'Comes on site for hands-on equipment work',
      'Is available 24/7 by phone, email, chat and on-site',
      'Prioritizes critical issues',
      'Keeps detailed ticket tracking throughout',
    ],
  },
  overviewBody: [
    {
      lead: 'New Wave IT\'s help desk tracks requests as tickets and handles them at the level they need.',
      facts: [
        { label: 'Tier 1', value: 'Everyday requests such as password resets, software installation and routine troubleshooting' },
        { label: 'Tier 2', value: 'Network issues, server problems and other faults that call for advanced diagnostics' },
        { label: 'Tier 3', value: 'Senior-level attention for critical outages, security incidents and infrastructure changes' },
      ],
      note: 'Every ticket has clear ownership and a documented path from request to resolution, backed by a knowledge base, dedicated account management and service reporting for leaders.',
    },
    {
      facts: COMPANY_FACTS,
      note: `Monthly rates are published, among them ${rate('computer')} and ${rate('user')}. A written quote is built from them after a free IT assessment.`,
    },
  ],
  highlights: ['Dedicated account management & priority routing', 'Priority handling for critical issues', 'Remote & on-site support', 'Advanced ticket tracking', 'Comprehensive knowledge base', 'Escalation management & executive reporting', 'Phone/email/chat/in-person support', 'Technician training & mentoring'],
  seoLink: '/l/it-support-guide',
  assessmentLabel: 'Talk to support',
  featureTitle: 'Support that is always ready',
  featureDescription: 'Clear escalation paths and multiple contact methods give your team a reliable way to get help.',
  featureCards: [
    { icon: Headphones, title: 'Tier 1 Support', description: 'Password resets, software installation, and everyday troubleshooting for fast resolution.' },
    { icon: Zap, title: 'Tier 2 Support', description: 'Network issues, server problems, and advanced diagnostics when work needs deeper investigation.' },
    { icon: Award, title: 'Tier 3 Support', description: 'Critical outages, security incidents, and infrastructure changes with senior-level attention.' },
  ],
  sections: [
    {
      title: 'How to reach us',
      cards: [
        { icon: Headphones, title: 'Phone', description: 'Call 24/7 for immediate assistance and priority handling for urgent problems.' },
        { icon: MessageSquare, title: 'Email', description: 'Send requests that need context or documentation for clear tracking and prioritization.' },
        { icon: Globe, title: 'Live Chat', description: 'Use real-time chat for quick questions, updates, and ticket visibility.' },
      ],
    },
    {
      title: 'Knowledge management',
      cards: [
        { icon: Award, title: 'Comprehensive Knowledge Base', description: 'Documented guidance and common resolutions support faster, more consistent service.' },
        { icon: Clock, title: 'Ticket Tracking & Escalation', description: 'Clear ownership, prioritized escalation, and a documented path from request to resolution.' },
        { icon: Headphones, title: 'Executive Reporting', description: 'Useful service reporting helps leaders understand trends, priorities, and ongoing work.' },
      ],
    },
    {
      title: 'Remote & on-site support',
      cards: [
        { icon: Globe, title: 'Remote Support', description: 'Secure remote assistance resolves common issues efficiently and gives users clear next steps.' },
        { icon: Headphones, title: 'On-Site Support', description: 'When the work needs hands-on attention, local technicians can support hardware, facilities, and complex changes.' },
      ],
    },
  ],
  faqs,
  relatedLinks: [
    { label: 'IT support in Fort Lauderdale', href: '/it-support-fort-lauderdale', description: 'Help desk, remote and on-site support for Fort Lauderdale and Broward County businesses.' },
    { label: 'IT support in Boca Raton', href: '/it-support-boca-raton', description: 'IT support for Boca Raton and south Palm Beach County, delivered from the Fort Lauderdale office.' },
    { label: 'South Florida service areas', href: '/managed-it-services-south-florida', description: 'The three counties New Wave IT serves and the cities in each, with links to the city pages.' },
    { label: 'Pricing and published rates', href: '/pricing', description: 'The published monthly rates in one table, with a quote builder.' },
    { label: 'IT Support Excellence Guide', href: '/l/it-support-guide', description: 'A longer read on support tiers, remote and on-site support, and knowledge management.' },
  ],
  ctaTitle: 'Need dependable IT support?',
  ctaDescription: 'Talk to the New Wave IT team about support coverage that matches the way your organization works.',
};

// Module-level so the page hands usePageMeta the same value on every render.
const jsonLd = servicePageJsonLd({
  path: '/service-category/live-it-support',
  name: '24/7 Live IT Support',
  description: 'Round-the-clock technical support for South Florida businesses by phone, remote access, and on-site visits.',
  serviceType: 'IT Support',
  areaServed: [
    { '@type': 'AdministrativeArea', name: 'South Florida' },
    { '@type': 'AdministrativeArea', name: 'Broward County' },
    { '@type': 'AdministrativeArea', name: 'Miami-Dade County' },
    { '@type': 'AdministrativeArea', name: 'Palm Beach County' },
  ],
  faqs,
});

export default function LiveITSupportServicePage() {
  usePageMeta({ ...IT_PAGE_META['/service-category/live-it-support'], jsonLd });

  return <ServiceCategoryPage data={service} breadcrumbs={IT_PAGE_META['/service-category/live-it-support'].breadcrumbs} />;
}
