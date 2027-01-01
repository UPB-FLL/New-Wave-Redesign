import { Cloud, Database, Globe, Lock, TrendingUp, Zap } from 'lucide-react';
import { ServiceCategoryPage, type FaqItem, type ServiceCategoryPageData } from '../components/brand/ServiceCategoryPage';
import { faq } from '../lib/brief';
import { COUNTIES_SERVED, OFFICE_ADDRESS } from '../lib/companyFacts';
import { PUBLISHED_RATES, usd, type RateKey } from '../lib/publishedRates';
import { IT_PAGE_META } from '../lib/routeMeta';
import { servicePageJsonLd } from '../lib/serviceSchema';
import { usePageMeta } from '../lib/usePageMeta';

const PATH = '/service-category/cloud-solutions';

// Prices are read from the published rates, never typed, so a price change is one edit.
const rate = (key: RateKey) => `${usd(PUBLISHED_RATES[key].dollars)} per ${PUBLISHED_RATES[key].per}`;
// The price list names these two rows "Office 365"; the service itself is "Microsoft 365" in prose.
const LICENSING_RATES = `${rate('microsoft365License')} for licensing only, or ${rate('microsoft365LicenseWithEmail')} for licensing and email`;

// The questions the page shows, and its FAQPage node. Each answer is a Brief: the page shows its parts
// and the node states the same parts as text (faq()).
const faqs: FaqItem[] = [
  faq('What is cloud migration?', {
    lead: "Moving a company's applications, data and email from servers and computers in its own office to services in a cloud provider's data centers.",
    pointsTitle: "New Wave IT's three steps",
    steps: true,
    points: [
      'Assess applications, data, dependencies and operational requirements',
      'Build a phased plan: clear ownership, validation, communication',
      'Move workloads in sequence, confirming performance after each stage',
    ],
  }),
  faq("What do New Wave IT's cloud solutions include?", {
    lead: 'Cloud migration planning and execution, and Microsoft 365 setup and management.',
    pointsTitle: 'Also included',
    points: [
      'Multi-cloud architecture design',
      'Hybrid environments connecting office systems to cloud services',
      'Cloud security and compliance work',
      'Backup and disaster recovery',
      'Cost optimization',
      'Continuous monitoring',
    ],
    note: 'Each engagement has a dedicated project manager.',
  }),
  faq('Does New Wave IT manage Microsoft 365?', {
    lead: 'Yes. New Wave IT, a Microsoft partner, sets up and manages Microsoft 365 under cloud solutions.',
    facts: [
      { label: 'Supports', value: 'Identity, applications and productivity tools in Microsoft environments' },
      { label: 'Licensing', value: 'On the published price list, in two rows named Office 365' },
    ],
  }),
  faq('How much do cloud solutions and Microsoft 365 licensing cost?', {
    lead: `Microsoft 365 licensing costs ${LICENSING_RATES}, each month.`,
    facts: [
      { label: 'Price list', value: 'Lists both as Office 365: rates per account, not totals. The full list is on the pricing page' },
      { label: 'Cloud work', value: 'Migrations and other work: a written quote after a free IT assessment' },
    ],
  }),
  faq('Is cloud work done remotely or on site?', {
    lead: 'Both: remote support and on-site visits.',
    facts: [
      { label: 'Remote', value: 'Cloud platforms and Microsoft 365 are administered over the internet' },
      { label: 'On site', value: `Visits from the office in Fort Lauderdale reach businesses in ${COUNTIES_SERVED}` },
    ],
  }),
  faq('Which areas does New Wave IT serve with cloud solutions?', {
    lead: `Businesses in ${COUNTIES_SERVED}, all served from the office by remote support and on-site visits.`,
    facts: [
      { label: 'Cities', value: 'Including Fort Lauderdale, Miami, Boca Raton and West Palm Beach' },
      { label: 'Office', value: OFFICE_ADDRESS },
    ],
  }),
  faq('How does a business start a cloud project with New Wave IT?', {
    lead: 'Start with a free IT assessment. A written quote follows, then onboarding.',
    facts: [
      { label: 'Call', value: '(561) 564-1846' },
      { label: 'Email', value: 'support@newwaveitfl.com' },
      { label: 'Online', value: 'The contact form on this site' },
      { label: 'Hours', value: 'Monday to Friday, 8am to 6pm' },
    ],
  }),
];

const service: ServiceCategoryPageData = {
  icon: Cloud,
  name: 'Cloud Solutions',
  heroTitle: 'Cloud decisions with a practical foundation',
  description: 'Strategic cloud adoption with migration, optimization, and multi-cloud management.',
  heroDescription: 'Build a cloud environment that supports real work, clear governance, and the pace of your business.',
  overviewTitle: 'What cloud services does an IT provider manage for a small business?',
  details: {
    lead: "New Wave IT, a managed IT services provider in South Florida, plans, moves and manages a small business's cloud services.",
    points: ['Business email and Microsoft 365', 'Backup and disaster recovery', 'Servers and applications hosted on a cloud platform'],
    facts: [
      { label: 'Its work', value: 'Migration planning, optimization of what is already running, ongoing management after the move' },
      { label: 'Platforms', value: 'Microsoft Azure, Amazon Web Services (AWS) and Google Cloud' },
      { label: 'Benefits', value: 'Add or remove capacity, keep spending tied to use, adopt new tools without buying hardware first' },
    ],
  },
  overviewBody: [
    {
      lead: 'New Wave IT, a Microsoft partner, sets up and manages Microsoft 365 for businesses in South Florida.',
      facts: [
        { label: 'The service', value: "Microsoft's subscription service for business email, the Office apps and file storage" },
        { label: 'Supports', value: 'Identity, applications and productivity tools in Microsoft environments' },
        { label: 'Ongoing', value: 'After a migration: backup and disaster recovery, cloud security and compliance work, continuous monitoring of usage and spend' },
        { label: 'Hybrid', value: 'Systems that stay in the office are connected to cloud services, with a plan for identity, data and operations' },
      ],
    },
    {
      facts: [
        { label: 'Office', value: OFFICE_ADDRESS },
        { label: 'Serves', value: `${COUNTIES_SERVED}, by remote support and on-site visits` },
        { label: 'Licensing', value: `${LICENSING_RATES}. Monthly rates, published as Office 365, not totals` },
        { label: 'Cloud work', value: 'Migration projects and other work: a written quote after a free IT assessment' },
        { label: 'Done by', value: 'Certified engineers' },
      ],
    },
  ],
  highlights: ['Multi-cloud architecture design', 'Cloud migration planning & execution', 'Microsoft 365 & productivity tools', 'Hybrid cloud environments', 'Cloud security & compliance', 'Cost optimization & FinOps', 'Backup & disaster recovery', 'Continuous monitoring & optimization'],
  seoLink: '/l/cloud-solutions-guide',
  assessmentLabel: 'Plan your cloud roadmap',
  featureTitle: 'Cloud platforms & services',
  featureCards: [
    { icon: Cloud, title: 'Microsoft Azure', description: 'Cloud infrastructure, identity, application, and productivity support designed around Microsoft environments.' },
    { icon: Database, title: 'Amazon Web Services', description: 'Flexible AWS architecture, migration planning, and operational management for evolving workloads.' },
    { icon: Globe, title: 'Google Cloud', description: 'Support for Google Cloud services and data workloads when the platform fits the organization.' },
  ],
  sections: [
    {
      title: 'Migration planning & execution',
      ordered: true,
      items: ['Assess applications, data, dependencies, and operational requirements.', 'Build a phased migration plan with clear ownership, validation, and communication.', 'Move workloads in a controlled sequence and confirm performance after each stage.'],
    },
    {
      title: 'Cost optimization & FinOps',
      cards: [
        { icon: TrendingUp, title: 'Right-Sizing', description: 'Match cloud resources to actual use so spend follows the needs of the workload.' },
        { icon: Database, title: 'Reserved Capacity', description: 'Evaluate committed-use options when stable workloads make them a practical fit.' },
        { icon: Zap, title: 'Continuous Monitoring', description: 'Review usage and spend regularly so changes are visible before they become surprises.' },
      ],
      callout: 'Cloud economics work best when architecture, usage visibility, and business planning are considered together.',
    },
    {
      title: 'Hybrid & multi-cloud strategy',
      cards: [
        { icon: Cloud, title: 'Hybrid Environments', description: 'Connect on-premises systems and cloud services with a deliberate plan for identity, data, and operations.' },
        { icon: Lock, title: 'Multi-Cloud Resilience', description: 'Use more than one platform when it creates meaningful resilience, capability, or vendor flexibility.' },
      ],
    },
  ],
  faqs,
  relatedLinks: [
    {
      label: 'South Florida service areas',
      href: '/managed-it-services-south-florida',
      description: 'The counties and cities New Wave IT serves from its Fort Lauderdale office.',
    },
    {
      label: 'Managed IT services in Fort Lauderdale',
      href: '/managed-it-services-fort-lauderdale',
      description: 'Ongoing monitoring, patching, backup, security and help desk at published monthly rates.',
    },
    {
      label: 'Pricing',
      href: '/pricing',
      description: 'The full published price list, including both Office 365 licensing rates, and a quote builder.',
    },
    {
      label: 'Cloud solutions strategy guide',
      href: '/l/cloud-solutions-guide',
      description: 'A longer read on cloud architecture, migration strategy and cost optimization.',
    },
  ],
  ctaTitle: 'Ready to make your cloud plan clearer?',
  ctaDescription: 'Talk with New Wave IT about a cloud roadmap that balances security, performance, cost, and the way your team works.',
};

// The Service node keeps the name, description and type it had; the area is the office's city and the three counties served.
const jsonLd = servicePageJsonLd({
  path: PATH,
  name: 'Cloud Solutions & Migration',
  description: 'Expert cloud migration to Azure, Microsoft 365, and AWS with cost optimization and hybrid cloud management for South Florida businesses.',
  serviceType: 'Cloud Computing',
  areaServed: [
    { '@type': 'AdministrativeArea', name: 'South Florida' },
    { '@type': 'AdministrativeArea', name: 'Broward County' },
    { '@type': 'AdministrativeArea', name: 'Miami-Dade County' },
    { '@type': 'AdministrativeArea', name: 'Palm Beach County' },
  ],
  faqs,
});

export default function CloudSolutionsServicePage() {
  usePageMeta({ ...IT_PAGE_META[PATH], jsonLd });

  return <ServiceCategoryPage data={service} breadcrumbs={IT_PAGE_META[PATH].breadcrumbs} />;
}
