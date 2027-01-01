import { ShieldCheck } from 'lucide-react';
import { ServiceCategoryPage, type FaqItem, type ServiceCategoryPageData } from '../components/brand/ServiceCategoryPage';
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
const faqs: FaqItem[] = [
  {
    question: 'What is Seawall?',
    answer:
      "Seawall is New Wave IT's managed security platform, an optional package for its managed IT clients. It combines endpoint detection and response, next-generation antivirus, secure access from anywhere, security log monitoring, automated response and compliance reporting, and a security operations center monitors it around the clock.",
  },
  {
    question: 'Which computers does Seawall protect?',
    answer: "Seawall's endpoint protection covers Windows, macOS and Linux computers and servers, each one an endpoint. Software installed on each enrolled device reports to the platform, so the protection goes with a laptop wherever it is used.",
  },
  {
    question: 'Can Seawall replace a VPN?',
    answer:
      "It can. Seawall's secure access gives each user an always-on secure connection, with zero trust rules deciding what each person and device may reach, from the office or anywhere else. That is the job a traditional VPN does, without its operating problems.",
  },
  {
    question: 'Does Seawall make a business HIPAA, PCI-DSS or SOC 2 compliant?',
    answer:
      "No security product makes a business compliant by itself. Seawall's compliance dashboards and reports show how its security controls line up with frameworks such as these, and help document them. An IT provider does not certify a business as compliant, and responsibility for meeting each requirement stays with the business.",
  },
  {
    question: 'How much does Seawall cost?',
    answer:
      `Seawall is ${PRICE}, an optional package added to a New Wave IT managed IT plan. ` +
      "The plan's monitoring, patching and support do not include managed endpoint detection and response (EDR) or a 24/7 security operations center (SOC); those come with Seawall. " +
      "New Wave IT's other published monthly rates are listed on the pricing page.",
  },
  {
    question: 'How does a business get Seawall?',
    answer: `Seawall is added to a managed IT plan as an option. The first step is a security assessment, followed by a written quote and onboarding. To schedule an assessment, use the contact page or call ${PHONE}.`,
  },
];

const page: ServiceCategoryPageData = {
  icon: ShieldCheck,
  name: 'Seawall',
  heroTitle: 'Seawall managed security platform',
  description: "Seawall is New Wave IT's managed security platform for South Florida businesses.",
  heroDescription:
    `Seawall is New Wave IT's managed security platform, an optional package at ${PRICE}: endpoint detection and response, secure access from anywhere, security monitoring and compliance reporting, watched around the clock by a security operations center.`,
  overviewTitle: 'What is Seawall?',
  details:
    "Seawall is the managed security platform New Wave IT runs for its clients. It protects the business's computers and servers, the connections its people use and the accounts they sign in with, and a security operations center watches it around the clock. " +
    'When Seawall finds a threat, analysts investigate it, contain it and report what happened and what to fix, in plain English.',
  overviewBody: [
    "Seawall is the platform at the center of New Wave IT's cybersecurity service, which adds assessments, penetration testing, incident response and training around it. " +
      `Seawall is optional: a managed IT plan's monitoring, patching and support do not include managed EDR or a 24/7 SOC, and a client adds both with Seawall, at ${PRICE}.`,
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
