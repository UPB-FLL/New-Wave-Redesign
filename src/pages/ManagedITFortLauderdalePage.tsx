import { BarChart3, HardDrive, Headphones, Monitor, RefreshCw, ShieldCheck } from 'lucide-react';
import { ServiceCategoryPage, type FaqItem, type ServiceCategoryPageData } from '../components/brand/ServiceCategoryPage';
import { faq } from '../lib/brief';
import { COMPANY_FACTS } from '../lib/companyFacts';
import { seawallOptionSentence } from '../lib/publishedRates';
import { IT_PAGE_META } from '../lib/routeMeta';
import { servicePageJsonLd } from '../lib/serviceSchema';
import { usePageMeta } from '../lib/usePageMeta';

// Local landing page for "managed IT services Fort Lauderdale" and "managed
// service provider" searches. It is the page that defines a managed service
// provider and explains flat monthly pricing; the help desk and day-to-day
// support belong to /it-support-fort-lauderdale, which this page links to.
// Every statement about the business is a row of docs/geo/fact-sheet.md, and
// every price comes from publishedRates.ts.
const PATH = '/managed-it-services-fort-lauderdale';

const PHONE = '(561) 564-1846';
const EMAIL = 'support@newwaveitfl.com';

// The Broward County cities the copy names, in the order it has always named them.
const BROWARD_CITIES = ['Fort Lauderdale', 'Hollywood', 'Pompano Beach', 'Coral Springs', 'Plantation', 'Pembroke Pines'];

// The questions the page shows. The FAQPage node below is built from this
// same list. Each answer is a Brief: the page shows its parts and the node
// states the same parts as text (faq()), so the markup states what a visitor reads.
// A question a section already answers under its own heading is not asked again here: the cost (the
// section of that name, which holds the rate list), what is included (its rows), the office and its
// hours (the overview) and the cities and on-site visits ("Where New Wave IT works").
const faqs: FaqItem[] = [
  faq('What is the difference between managed IT services and IT support?', {
    lead: 'IT support is the help desk: someone to call when a password, printer or laptop stops working. Managed IT services include it and add monitoring, maintenance, managed backups and planning, work done before something breaks, for a flat monthly price.',
    note: 'New Wave IT offers both.',
  }),
  faq('Is there a long-term contract?', {
    lead: 'No long-term contract is required for managed IT services from New Wave IT.',
  }),
  faq('Does New Wave IT manage Microsoft 365?', {
    lead: 'Yes, as part of its cloud solutions service. New Wave IT is a Microsoft partner, and licensing is on the published price list as its two Office 365 rates.',
  }),
];

const page: ServiceCategoryPageData = {
  icon: Monitor,
  name: 'Managed IT Services in Fort Lauderdale',
  heroTitle: 'Managed IT services in Fort Lauderdale',
  description: 'Managed IT services for Fort Lauderdale businesses at published monthly rates.',
  heroDescription:
    "Monitoring, patching, backup, security and a help desk for businesses in Fort Lauderdale and Broward County, run from New Wave IT's Fort Lauderdale office at published monthly rates.",
  overviewTitle: 'Who provides managed IT services in Fort Lauderdale?',
  details: {
    lead: 'New Wave IT is a managed IT services provider (MSP) with a staffed office in Fort Lauderdale. It runs IT for other businesses: their computers, servers and network.',
    pointsTitle: 'One provider responsible for keeping them',
    points: ['Running', 'Secure', 'Planned'],
  },
  overviewBody: [{ facts: COMPANY_FACTS }],
  highlights: [
    'Staffed office in Fort Lauderdale',
    'Remote support and on-site visits',
    'Help desk for every user',
    'Flat monthly pricing at published rates',
    'No long-term contract required',
    '24/7 emergency line',
  ],
  // The second header button goes to the price list, the subject of this page; the guide is among the related links.
  seoLink: '/pricing',
  guideLabel: 'See the published rates',
  assessmentLabel: 'Get a free IT assessment',
  featureTitle: 'What managed IT services include',
  featureCards: [
    { icon: Monitor, title: 'Monitoring and maintenance', description: 'Devices, servers and the network are watched and maintained so issues are found early.' },
    { icon: RefreshCw, title: 'Patch management', description: 'Updates and security patches are applied for you instead of waiting on each user.' },
    { icon: ShieldCheck, title: 'Endpoint protection', description: `Endpoint protection on the computers and servers under management. ${seawallOptionSentence()}` },
    { icon: HardDrive, title: 'Backup and recovery', description: 'Managed backups, with a recovery plan for getting data and systems back.' },
    { icon: Headphones, title: 'Help desk', description: 'Every user can turn to the help desk with day-to-day problems.' },
    { icon: BarChart3, title: 'Planning', description: 'Regular reviews of what to upgrade, replace or budget for next.' },
  ],
  sections: [
    {
      title: 'What is a managed service provider?',
      body: [
        {
          lead: "A managed service provider (MSP) takes ongoing responsibility for another business's IT systems in return for a recurring fee.",
          facts: [
            { label: 'Break-fix', value: 'The older arrangement: call a technician when something breaks and pay for that repair, usually by the hour' },
            { label: 'Its cost', value: 'Unknown until the invoice arrives, with no provider responsible for preventing the next failure' },
          ],
          note: 'The MSP arrangement is called managed IT services.',
        },
      ],
    },
    {
      title: 'What do managed IT services cost in Fort Lauderdale?',
      // The rate list states the per-unit rates. The assessment and the quote are steps of switching,
      // below, and the list's own link leads to the pricing page.
      body: [
        {
          lead: 'A set amount each month instead of an hourly bill. New Wave IT sets it per unit, so it depends on how many of each a business has, and the monthly figure is known before onboarding starts.',
          rates: true,
        },
      ],
    },
    {
      title: 'Where New Wave IT works',
      body: [
        {
          lead: "New Wave IT serves businesses across Broward County from its office in Fort Lauderdale's Progresso Village.",
          pointsTitle: 'Cities served include',
          points: BROWARD_CITIES,
          facts: [
            { label: 'Remote', value: 'Monitoring and patching' },
            { label: 'On site', value: 'A visit for a problem that needs hands on the hardware' },
            { label: 'Contact', value: `${PHONE} or ${EMAIL}` },
          ],
        },
      ],
    },
    {
      title: 'IT for healthcare practices and family offices',
      body: [
        {
          lead: 'Healthcare practices and family offices have extra requirements for backup, access and record-keeping. Both industry pages are linked below.',
          facts: [
            { label: 'Healthcare', value: 'Patient data encryption and backup, healthcare-specific disaster recovery, and audit trail and compliance reporting' },
            { label: 'Family offices', value: 'Financial data encryption and backup, multi-generational access controls and privacy-first network architecture' },
          ],
        },
      ],
    },
    {
      title: 'How does a business switch to New Wave IT?',
      body: ['Switching to New Wave IT takes three steps.'],
      ordered: true,
      items: [
        'A free IT assessment of your systems, support history and risks.',
        'A written quote built from the published rates.',
        'Onboarding to a plan with clear owners and dates, followed by managed support with regular reviews.',
      ],
    },
  ],
  faqs,
  relatedLinks: [
    { label: 'IT support in Fort Lauderdale', href: '/it-support-fort-lauderdale', description: 'The help desk and day-to-day support, from the same office.' },
    { label: 'Managed IT services', href: '/service-category/managed-it-services', description: 'The service in full: transition, planning and reporting.' },
    { label: 'Cybersecurity', href: '/service-category/cybersecurity', description: 'Threat detection and response, and security awareness training.' },
    { label: 'Cloud solutions', href: '/service-category/cloud-solutions', description: 'Microsoft 365 management, cloud migration and hybrid environments.' },
    { label: 'Pricing', href: '/pricing', description: 'The full published price list and an estimate builder.' },
    { label: 'South Florida service areas', href: '/managed-it-services-south-florida', description: 'The three counties New Wave IT serves and the cities in each.' },
    { label: 'Managed IT services in Miami', href: '/managed-it-services-miami', description: 'Miami-Dade County, served from the Fort Lauderdale office.' },
    { label: 'Managed IT services in West Palm Beach', href: '/managed-it-services-west-palm-beach', description: 'Palm Beach County, served from the Fort Lauderdale office.' },
    { label: 'Healthcare IT', href: '/service-category/healthcare', description: 'IT for medical practices.' },
    { label: 'Family office IT', href: '/service-category/family-offices', description: 'IT built around privacy for family offices.' },
    { label: 'Managed IT services strategy guide', href: '/l/managed-it-guide', description: 'A longer read on moving from break-fix support to managed services.' },
  ],
  ctaTitle: 'Ready for managed IT in Fort Lauderdale?',
  ctaDescription: 'Start with a free IT assessment and a written quote built from the published rates.',
};

// Built once: the Service for this page and the FAQPage for the questions above.
const jsonLd = servicePageJsonLd({
  path: PATH,
  name: 'Managed IT Services in Fort Lauderdale',
  description:
    "Managed IT services for Fort Lauderdale and Broward County businesses from New Wave IT's Fort Lauderdale office: monitoring, patching, backup, endpoint protection and a help desk at published monthly rates.",
  serviceType: 'Managed IT Services',
  areaServed: [
    { '@type': 'City', name: 'Fort Lauderdale' },
    { '@type': 'AdministrativeArea', name: 'Broward County' },
  ],
  faqs,
});

export default function ManagedITFortLauderdalePage() {
  usePageMeta({ ...IT_PAGE_META[PATH], jsonLd });

  return <ServiceCategoryPage data={page} breadcrumbs={IT_PAGE_META[PATH].breadcrumbs} />;
}
