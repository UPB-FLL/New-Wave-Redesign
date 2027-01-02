import { Award, Clock, Globe, Headphones, MessageSquare, Zap } from 'lucide-react';
import { ServiceCategoryPage, type ServiceCategoryPageData } from '../components/brand/ServiceCategoryPage';
import { faq } from '../lib/brief';
import { COMPANY_FACTS, COUNTIES_SERVED } from '../lib/companyFacts';
import { IT_PAGE_META } from '../lib/routeMeta';
import { servicePageJsonLd } from '../lib/serviceSchema';
import type { FaqItem } from '../lib/structuredData';
import { usePageMeta } from '../lib/usePageMeta';

// Shown on the page and marked up as its FAQPage: one list, so the two cannot differ. Each answer is
// a Brief: the page shows its parts and the node states the same parts as text (faq()). A question
// the page already answers under a heading of its own is not asked again here: what the service
// includes (the highlights and the rows) and whether it is remote or on site (that section).
const faqs: FaqItem[] = [
  faq('What does an IT help desk do?', {
    lead: 'An IT help desk is the single point of contact staff use when technology stops them from working. It records each request as a ticket, resolves what it can and escalates the rest to more senior engineers or an on-site visit.',
  }),
  // The page has no pricing section, so the six rates are listed here.
  faq('How much does IT support cost?', {
    lead: 'IT support is quoted in writing from the published monthly rates after a free IT assessment, with no long-term contract required.',
    rates: true,
  }),
  faq('Which areas does New Wave IT serve?', {
    lead: `Fort Lauderdale, Miami, Boca Raton, West Palm Beach and the rest of ${COUNTIES_SERVED}, by remote support and on-site visits from the Fort Lauderdale office.`,
  }),
  faq('What are New Wave IT\'s support hours?', {
    lead: 'Monday to Friday, 8am to 6pm, with a 24/7 emergency line. Call (561) 564-1846 for an urgent problem, or email support@newwaveitfl.com.',
  }),
  faq('How do I get started with IT support from New Wave IT?', {
    lead: 'Start with a free IT assessment of your devices, your accounts and the problems your staff report most. A written quote built from the published rates follows, and once you accept it you are onboarded onto New Wave IT\'s help desk.',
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
    note: 'New Wave IT, a managed IT services provider, runs a live help desk for South Florida businesses.',
  },
  overviewBody: [{ facts: COMPANY_FACTS }],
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
