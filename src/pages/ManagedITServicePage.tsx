import { BarChart3, Lock, Monitor, TrendingUp } from 'lucide-react';
import { ServiceCategoryPage, type FaqItem, type ServiceCategoryPageData } from '../components/brand/ServiceCategoryPage';
import { faq } from '../lib/brief';
import { COMPANY_FACTS, COUNTIES_SERVED, OFFICE_ADDRESS } from '../lib/companyFacts';
import { PUBLISHED_RATES, seawallOptionSentence, type RateKey, usd } from '../lib/publishedRates';
import { IT_PAGE_META } from '../lib/routeMeta';
import { servicePageJsonLd } from '../lib/serviceSchema';
import { usePageMeta } from '../lib/usePageMeta';

const PATH = '/service-category/managed-it-services';

// Every price in the copy is read from the published rates, so a price change is one edit there.
const rate = (key: RateKey) => `${usd(PUBLISHED_RATES[key].dollars)} per ${PUBLISHED_RATES[key].per}`;

// One list for the page and for its FAQPage node. Each answer is a Brief: the page shows its parts
// and the node states the same parts as text (faq()).
const faqs: FaqItem[] = [
  faq('What is a managed service provider (MSP)?', {
    lead: "A managed service provider (MSP) takes ongoing responsibility for another organization's IT under an agreement, usually for a fixed monthly fee, instead of billing for each repair.",
    pointsTitle: 'Its work typically covers',
    points: ['Monitoring', 'Updates', 'Backups', 'Security', 'User support'],
    note: 'New Wave IT is a managed service provider based in South Florida.',
  }),
  faq('What is the difference between managed IT services and break-fix support?', {
    lead: 'Break-fix pays for a repair after something fails. Managed IT services are ongoing, for a set monthly fee.',
    facts: [
      { label: 'Break-fix', value: 'Called after a failure and billed by the hour or by the visit, with no monitoring or maintenance between calls' },
      { label: 'Managed IT', value: 'Monitored, patched and maintained every month by one team that already knows the systems and is responsible for them' },
    ],
  }),
  faq("What do New Wave IT's managed IT services include?", {
    lead: 'Monitoring, patching, routine maintenance and user support, plus backup management, recovery planning and security controls.',
    pointsTitle: 'Also included',
    points: ['Reports on support activity, trends and investment needs', 'Strategic planning and roadmapping', 'Cloud integration and management', 'Quarterly business reviews'],
  }),
  faq('How much do managed IT services cost?', {
    lead: `Flat monthly rates per unit, from ${rate('user')} and ${rate('computer')}, with no long-term contract required.`,
    note: `The price list has both a per-device rate and a per-user rate, plus ${rate('server')} and ${rate('location')} for network monitoring. All six rates are under "Transparent, predictable billing" above.`,
  }),
  faq('Which areas does New Wave IT serve, and is the work remote or on site?', {
    lead: `${COUNTIES_SERVED} in South Florida, through remote support and on-site visits.`,
    facts: [
      { label: 'Cities', value: 'Fort Lauderdale, Miami, Boca Raton and West Palm Beach' },
      { label: 'On site', value: `Visits come from the office at ${OFFICE_ADDRESS}` },
    ],
  }),
  faq('How does a business get started with New Wave IT?', {
    lead: 'It starts with a free IT assessment of current systems, support history, risks and priorities.',
    pointsTitle: 'Then',
    steps: true,
    points: ['A written quote built from the published rates', 'An onboarding plan with clear ownership', 'Steady-state support'],
    note: 'To begin, request an assessment on the contact page or call (561) 564-1846.',
  }),
];

const service: ServiceCategoryPageData = {
  icon: Monitor,
  name: 'Managed IT Services',
  heroTitle: 'Managed IT with a clear point of view',
  description: 'Proactive monitoring, maintenance, and optimization of your entire IT infrastructure.',
  heroDescription: 'A dependable technology program that helps your organization plan, maintain, and improve the systems it relies on.',
  overviewTitle: 'What are managed IT services?',
  details: {
    lead: "An outside company, called a managed service provider (MSP), runs a business's technology month after month for a recurring fee, usually a fixed monthly amount, rather than being called in only after something fails.",
    pointsTitle: "What New Wave IT's managed services team does",
    points: ['Monitors systems', 'Applies patches', 'Manages backups', 'Supports users', 'Plans for IT growth'],
    note: 'The provider looks after computers, servers, networks and user accounts. The aim is to find and fix problems before they interrupt work and to make routine IT costs predictable.',
  },
  overviewBody: [{ facts: COMPANY_FACTS }],
  highlights: ['Continuous infrastructure monitoring', 'Strategic planning & roadmapping', 'Patch management & updates', 'Backup & disaster recovery', 'Cloud integration & management', 'Performance optimization', 'Transparent billing', 'Quarterly business reviews'],
  seoLink: '/l/managed-it-guide',
  assessmentLabel: 'Schedule an IT assessment',
  featureTitle: 'What managed IT services include',
  featureDescription: 'A practical operating model that covers daily maintenance, protection, and long-term technology planning.',
  featureCards: [
    { icon: Monitor, title: 'Daily Operations', description: 'Monitoring, patching, routine maintenance, and user support keep daily technology work organized.' },
    { icon: Lock, title: 'Protection & Recovery', description: `Backup management, recovery planning, and security controls help support business continuity. ${seawallOptionSentence()}` },
    { icon: BarChart3, title: 'Visibility & Reporting', description: 'Useful reports turn support activity, trends, and investment needs into information leaders can act on.' },
  ],
  sections: [
    {
      title: 'The transition process',
      ordered: true,
      items: ['Assess current systems, support history, risks, and priorities.', 'Create a practical onboarding plan with clear ownership and timelines.', 'Move into steady-state support with ongoing improvement and communication.'],
    },
    {
      title: 'Strategic planning & roadmapping',
      cards: [
        { icon: TrendingUp, title: 'Technology Planning', description: 'Plan investment around the business outcomes, users, and risk profile that matter most.' },
        { icon: BarChart3, title: 'Capacity Management', description: 'Understand where systems need room to grow before performance or availability is affected.' },
        { icon: Lock, title: 'Risk Mitigation', description: 'Use recurring reviews to identify gaps and prioritize steps that make the environment more resilient.' },
      ],
    },
    {
      title: 'Transparent, predictable billing',
      // The rates as a list, beside the two cards the section has always had.
      body: [
        {
          lead: 'A flat monthly amount, built from published rates, with no long-term contract required.',
          rates: true,
          note: 'A written quote is built from these rates. The pricing page has the same list and a quote builder.',
        },
      ],
      cards: [
        { icon: Monitor, title: 'Fixed Monthly Fee', description: 'Simple pricing helps teams plan routine technology costs with more confidence.' },
        { icon: BarChart3, title: 'Clear Scope', description: 'We set expectations about what is included, what needs a project plan, and what changes as your organization evolves.' },
      ],
    },
  ],
  faqs,
  relatedLinks: [
    { label: 'Managed IT services in Fort Lauderdale', href: '/managed-it-services-fort-lauderdale', description: 'For businesses in Fort Lauderdale and Broward County, where New Wave IT has its office.' },
    { label: 'Managed IT services in Miami', href: '/managed-it-services-miami', description: 'For Miami and Miami-Dade County businesses, served from the Fort Lauderdale office.' },
    { label: 'Managed IT services in West Palm Beach', href: '/managed-it-services-west-palm-beach', description: 'Managed IT and IT support for West Palm Beach and Palm Beach County businesses.' },
    { label: 'South Florida service areas', href: '/managed-it-services-south-florida', description: 'The three counties New Wave IT serves and the local page for each area.' },
    { label: 'Pricing', href: '/pricing', description: 'Every published monthly rate in one table.' },
    { label: 'Managed IT services strategy guide', href: '/l/managed-it-guide', description: 'A longer read on service scope, the transition to managed services and strategic planning.' },
  ],
  relatedTitle: 'Areas served, pricing and the guide',
  ctaTitle: 'Ready for a more dependable IT operation?',
  ctaDescription: 'Talk to New Wave IT about an operating model that gives your team clearer priorities and a reliable technology partner.',
};

// The Service node keeps the name, description and type this page has always declared.
const jsonLd = servicePageJsonLd({
  path: PATH,
  name: 'Managed IT Services',
  description: 'Fully managed IT services for South Florida businesses with 24/7 monitoring, patch management, backup, and disaster recovery at flat-rate pricing.',
  serviceType: 'Managed IT Services',
  areaServed: [
    { '@type': 'AdministrativeArea', name: 'South Florida' },
    { '@type': 'AdministrativeArea', name: 'Broward County' },
    { '@type': 'AdministrativeArea', name: 'Miami-Dade County' },
    { '@type': 'AdministrativeArea', name: 'Palm Beach County' },
  ],
  faqs,
});

export default function ManagedITServicePage() {
  usePageMeta({ ...IT_PAGE_META[PATH], jsonLd });

  return <ServiceCategoryPage data={service} breadcrumbs={IT_PAGE_META[PATH].breadcrumbs} />;
}
