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
// and the node states the same parts as text (faq()). What the service includes is the highlights
// and the rows, so it is not asked again here, and the migration steps stay in their own section.
// The cost answer is the one place the page names the two licensing rates.
const faqs: FaqItem[] = [
  faq('What is cloud migration?', {
    lead: "Moving a company's applications, data and email from servers and computers in its own office to services in a cloud provider's data centers.",
  }),
  faq('Does New Wave IT manage Microsoft 365?', {
    lead: "Yes. New Wave IT, a Microsoft partner, sets up and manages Microsoft 365, Microsoft's subscription service for business email, the Office apps and file storage.",
  }),
  faq('How much do cloud solutions and Microsoft 365 licensing cost?', {
    lead: `Microsoft 365 licensing costs ${LICENSING_RATES}, each month. The price list names both rates Office 365, and each is per account, not a total.`,
    note: 'Migration projects and other cloud work get a written quote after a free IT assessment.',
  }),
  faq('Is cloud work done remotely or on site?', {
    lead: 'Both. Cloud platforms and Microsoft 365 are administered over the internet, and on-site visits come from the office in Fort Lauderdale.',
  }),
  faq('Which areas does New Wave IT serve with cloud solutions?', {
    lead: `Businesses in ${COUNTIES_SERVED}, including Fort Lauderdale, Miami, Boca Raton and West Palm Beach.`,
  }),
  faq('How does a business start a cloud project with New Wave IT?', {
    lead: 'Start with a free IT assessment. A written quote follows, then onboarding.',
    note: 'Call (561) 564-1846, email support@newwaveitfl.com or use the contact form on this site, Monday to Friday, 8am to 6pm.',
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
    note: 'A cloud service lets a business add or remove capacity, keep spending tied to use and adopt new tools without buying hardware first.',
  },
  // The platforms, migration, cost and hybrid work each have rows of their own below, and Microsoft 365
  // and its price have a question each, so the overview keeps to who does the work and where.
  overviewBody: [
    {
      facts: [
        { label: 'Office', value: OFFICE_ADDRESS },
        { label: 'Serves', value: `${COUNTIES_SERVED}, by remote support and on-site visits` },
        { label: 'Done by', value: 'Certified engineers, with a dedicated project manager on each engagement' },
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
