import { ShieldCheck } from 'lucide-react';
import { ServiceCategoryPage, type FaqItem, type ServiceCategoryPageData } from '../components/brand/ServiceCategoryPage';
import { faq } from '../lib/brief';
import { seawallPrice, SEAWALL_RATE } from '../lib/publishedRates';
import { IT_PAGE_META } from '../lib/routeMeta';
import { servicePageJsonLd } from '../lib/serviceSchema';
import { usePageMeta } from '../lib/usePageMeta';
import { SEAWALL_FEATURES } from './seawallFeatures';

// Seawall is New Wave IT's own name for the managed security platform it runs
// for clients (owner, 2026-12-20). It is white-labeled: the page names no
// vendor. Every feature below is one the underlying products list on their own
// product pages (read 2026-12-20; docs/geo/fact-sheet.md, section 12a).
// Seawall is an optional package, not part of every plan: managed EDR and the
// 24/7 SOC come with it, at the rate in publishedRates.ts (SEAWALL_RATE; owner,
// 2026-12-21). The feature list lives in ./seawallFeatures.
const PATH = '/service-category/cybersecurity/seawall';

const PHONE = '(561) 564-1846';
const PRICE = seawallPrice();

// Shown on the page and handed to the FAQPage node, so the markup states exactly what a visitor reads.
// Each answer is a Brief: the page shows its parts and the node states the same parts as text (faq()).
const faqs: FaqItem[] = [
  faq('What is Seawall?', {
    lead: "Seawall is New Wave IT's managed security platform, an optional package for its managed IT clients.",
    pointsTitle: 'It combines',
    points: ['Endpoint detection and response', 'Next-generation antivirus', 'Secure access from anywhere', 'Security log monitoring', 'Automated response', 'Compliance reporting'],
    note: 'A security operations center monitors it around the clock.',
  }),
  faq('Which computers does Seawall protect?', {
    lead: 'Windows, macOS and Linux computers and servers, each one an endpoint.',
    note: 'Software installed on each enrolled device reports to the platform, so protection goes with a laptop wherever it is used.',
  }),
  faq('Can Seawall replace a VPN?', {
    lead: "It can. Seawall's secure access does a traditional VPN's job, without its operating problems.",
    facts: [
      { label: 'Connection', value: 'Always-on and secure for each user, from the office or anywhere else' },
      { label: 'Zero trust', value: 'Rules decide what each person and device may reach' },
    ],
  }),
  faq('Does Seawall make a business HIPAA, PCI-DSS or SOC 2 compliant?', {
    lead: 'No security product makes a business compliant by itself.',
    facts: [
      { label: 'Seawall', value: 'Compliance dashboards and reports show how its security controls line up with frameworks such as these, and help document them' },
      { label: 'IT provider', value: 'Does not certify a business as compliant' },
      { label: 'Business', value: 'Keeps responsibility for meeting each requirement' },
    ],
  }),
  faq('How much does Seawall cost?', {
    // The first sentence is the one SeawallPage.test.tsx reads on the page.
    lead: `Seawall is ${PRICE}, an optional package added to a New Wave IT managed IT plan.`,
    facts: [
      { label: 'Seawall', value: 'Adds managed endpoint detection and response (EDR) and a 24/7 security operations center (SOC)' },
      { label: 'Plan alone', value: 'Monitoring, patching and support, without either' },
    ],
    note: 'Other published monthly rates are on the pricing page.',
  }),
  faq('How does a business get Seawall?', {
    lead: 'Seawall is added to a managed IT plan as an option.',
    pointsTitle: 'The steps',
    steps: true,
    points: ['A security assessment', 'A written quote', 'Onboarding'],
    note: `To schedule an assessment, use the contact page or call ${PHONE}.`,
  }),
];

const page: ServiceCategoryPageData = {
  icon: ShieldCheck,
  name: 'Seawall',
  heroTitle: 'Seawall managed security platform',
  description: "Seawall is New Wave IT's managed security platform for South Florida businesses.",
  heroDescription:
    `Seawall is New Wave IT's managed security platform, an optional package at ${PRICE}: endpoint detection and response, secure access from anywhere, security monitoring and compliance reporting, watched around the clock by a security operations center.`,
  overviewTitle: 'What is Seawall?',
  details: {
    lead: 'Seawall is the managed security platform New Wave IT runs for its clients.',
    pointsTitle: 'With Seawall',
    points: [
      'Protection for computers, servers, connections and sign-in accounts',
      'A security operations center watching around the clock',
      'Analysts who investigate and contain each threat found',
      'Plain-English reports on what happened and what to fix',
    ],
  },
  overviewBody: [
    {
      lead: "Seawall sits at the center of New Wave IT's cybersecurity service.",
      pointsTitle: 'Around it, the service adds',
      points: ['Assessments', 'Penetration testing', 'Incident response', 'Training'],
      note: `Seawall is optional, at ${PRICE}. A managed IT plan's monitoring, patching and support do not include managed EDR or a 24/7 SOC; Seawall adds both.`,
    },
  ],
  highlights: [
    `Optional package, ${PRICE}`,
    'Managed endpoint detection and response',
    'Next-generation antivirus',
    '24/7 security operations center',
    'Ransomware early warning',
    'Zero trust secure access from anywhere',
    'Web filtering and secure DNS',
    'Cloud firewall with SSL inspection',
    'Security log monitoring (SIEM)',
    'Automated response playbooks',
    'Compliance dashboards and reports',
  ],
  seoLink: '/l/cybersecurity-guide',
  assessmentLabel: 'Schedule a security assessment',
  featureTitle: 'Seawall features',
  featureDescription: 'Six layers, managed as one platform.',
  featureCards: SEAWALL_FEATURES,
  faqs,
  relatedLinks: [
    { label: 'Cybersecurity services', href: '/service-category/cybersecurity', description: 'Assessments, penetration testing, incident response and compliance work around Seawall.' },
    { label: 'Cyber threat center', href: '/cybersecurity', description: 'Ransomware, phishing and the other threats facing South Florida businesses.' },
    { label: 'Pricing', href: '/pricing', description: "New Wave IT's published monthly rates and a quote builder." },
    { label: 'Complete cybersecurity guide', href: '/l/cybersecurity-guide', description: 'A longer read on building a layered security program.' },
  ],
  relatedTitle: 'Cybersecurity services, threats and pricing',
  ctaTitle: 'Ready to put Seawall in front of your business?',
  ctaDescription: 'Schedule a confidential security assessment, and we will show you where Seawall closes the gaps.',
};

const jsonLd = servicePageJsonLd({
  path: PATH,
  name: 'Seawall managed security platform',
  description:
    `New Wave IT's managed security platform, an optional package at ${PRICE}: endpoint detection and response, next-generation antivirus, a 24/7 security operations center, zero trust secure access, SIEM, automated response and compliance reporting.`,
  serviceType: 'Managed security',
  offer: { price: SEAWALL_RATE.dollars, unitText: SEAWALL_RATE.per },
  areaServed: [
    { '@type': 'AdministrativeArea', name: 'South Florida' },
    { '@type': 'AdministrativeArea', name: 'Broward County' },
    { '@type': 'AdministrativeArea', name: 'Miami-Dade County' },
    { '@type': 'AdministrativeArea', name: 'Palm Beach County' },
  ],
  faqs,
});

export default function SeawallPage() {
  usePageMeta({ ...IT_PAGE_META[PATH], jsonLd });

  return <ServiceCategoryPage data={page} breadcrumbs={IT_PAGE_META[PATH].breadcrumbs} />;
}
