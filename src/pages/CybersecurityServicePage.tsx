import { AlertTriangle, BarChart3, Eye, Lock, Shield, Users } from 'lucide-react';
import { ServiceCategoryPage, type FaqItem, type ServiceCategoryPageData } from '../components/brand/ServiceCategoryPage';
import { faq } from '../lib/brief';
import { COMPANY_FACTS, COUNTIES_SERVED, OFFICE_ADDRESS } from '../lib/companyFacts';
import { seawallPrice } from '../lib/publishedRates';
import { IT_PAGE_META } from '../lib/routeMeta';
import { servicePageJsonLd } from '../lib/serviceSchema';
import { usePageMeta } from '../lib/usePageMeta';

const PATH = '/service-category/cybersecurity';

const PHONE = '(561) 564-1846';

// One list for the page and for its FAQPage node. Each answer is a Brief: the page shows its parts
// and the node states the same parts as text (faq()).
// Cybersecurity has no line of its own on the price list, and nothing says which published
// rate covers it, so the cost answer gives no figure and no unit: the price is a written quote.
const faqs: FaqItem[] = [
  faq('What does a managed service provider (MSP) do for cybersecurity?', {
    lead: "A managed service provider (MSP) runs another business's IT for a recurring fee, security included.",
    pointsTitle: 'For cybersecurity, an MSP typically',
    points: ['Keeps protection on computers and servers', 'Monitors for threats', 'Responds to incidents', 'Tests for weaknesses', 'Trains employees'],
    note: 'New Wave IT is an MSP in South Florida, and cybersecurity is one of its services.',
  }),
  faq("What does New Wave IT's cybersecurity service include?", {
    lead: 'Threat monitoring, advanced threat detection with behavioral analysis, multi-layer endpoint and network protection, and a zero-trust architecture.',
    pointsTitle: 'Also included',
    points: ['Vulnerability assessment and penetration testing', 'Incident response and forensic investigation', 'Employee security awareness training', 'Regulatory compliance management'],
  }),
  faq('How much do cybersecurity services cost?', {
    lead: 'New Wave IT does not publish one price for cybersecurity as a whole.',
    facts: [
      { label: 'By quote', value: 'Assessments, testing and compliance work, in a written quote after a security assessment' },
      { label: 'Optional', value: `Seawall, with managed endpoint detection and response (EDR) and a 24/7 security operations center (SOC), at ${seawallPrice()}` },
    ],
    note: 'The published monthly rates are on the pricing page.',
  }),
  faq('Which areas does New Wave IT serve, and is cybersecurity work done remotely or on site?', {
    lead: `Businesses in ${COUNTIES_SERVED}, by remote support and on-site visits.`,
    facts: [
      { label: 'Office', value: OFFICE_ADDRESS },
      { label: 'Remote', value: 'In general, monitoring and endpoint protection, which run through software installed on each device' },
    ],
  }),
  faq('Does New Wave IT help with HIPAA, PCI-DSS or SOC 2 requirements?', {
    lead: 'Yes. The cybersecurity service offers support for HIPAA, PCI-DSS, SOC 2 and other requirements through a managed compliance roadmap.',
    facts: [
      { label: 'IT provider', value: 'Puts technical controls in place and documents them, but does not certify a business as compliant' },
      { label: 'Business', value: 'Keeps responsibility for meeting each requirement' },
    ],
  }),
  faq("How does a business get started with New Wave IT's cybersecurity service?", {
    lead: 'The first step is a security assessment, which identifies vulnerabilities.',
    pointsTitle: 'Then',
    steps: true,
    points: ['A practical security roadmap', 'A written quote', 'Onboarding'],
    note: `To schedule an assessment, use the contact page or call ${PHONE}.`,
  }),
];

const service: ServiceCategoryPageData = {
  icon: Shield,
  name: 'Cybersecurity',
  heroTitle: 'Enterprise-grade security defense',
  description: 'Enterprise-grade security solutions to protect your business from evolving cyber threats.',
  heroDescription: 'Protect your organization with around-the-clock monitoring, advanced threat detection, and incident response planning.',
  overviewTitle: 'What cybersecurity services does a small business need from an IT provider?',
  details: {
    lead: 'A small business generally needs its IT provider to cover a short list of security work.',
    points: [
      'Protection on computers and servers',
      'Threat monitoring with an incident response plan',
      'Regular testing for weaknesses',
      'A network split into separate zones',
      'Employee security awareness training',
      'Help with regulations and standards for its data',
    ],
    note: 'New Wave IT, an IT company in South Florida, covers each item in its cybersecurity program, with threat monitoring, advanced detection capabilities and response protocols.',
  },
  // The company's facts as rows, then how cybersecurity is priced. The Seawall line keeps the words
  // SeawallPage.test.tsx looks for ("a client adds them with Seawall, ...").
  overviewBody: [
    {
      facts: [...COMPANY_FACTS, { label: 'Pricing', value: 'No single published price: a written quote after a security assessment of the business' }],
      note: `Endpoint detection and response and a 24/7 security operations center are optional: a client adds them with Seawall, New Wave IT's managed security platform, at ${seawallPrice()}.`,
    },
  ],
  highlights: ['24/7 SOC monitoring with Seawall (optional)', 'Zero-trust architecture', 'Advanced threat detection & behavioral analysis', 'Comprehensive vulnerability assessment & penetration testing', 'Regulatory compliance management', 'Incident response & forensic investigation', 'Employee security awareness training', 'Multi-layer endpoint & network protection'],
  seoLink: '/l/cybersecurity-guide',
  assessmentLabel: 'Schedule a security assessment',
  featureTitle: 'Security framework',
  featureCards: [
    { icon: Lock, title: 'Zero-Trust Architecture', description: 'Continuous authentication and authorization help remove implicit trust from users, devices, and systems.' },
    { icon: Eye, title: 'Threat Detection & Response', description: 'Behavioral analysis and monitoring help identify and respond to incidents with a clear containment plan.' },
    { icon: BarChart3, title: 'Compliance & Governance', description: 'Support for HIPAA, PCI-DSS, SOC 2, and other requirements through a managed compliance roadmap.' },
  ],
  sections: [
    {
      title: 'Attack surface management',
      // What the term means, beside the three cards the section has always had. The cards say what
      // each of the three is for (security gaps, devices, isolating critical systems and data).
      body: [
        {
          lead: "An attack surface is every point where an attacker could enter a business's systems. Attack surface management is the ongoing work of finding those points and closing or protecting them.",
          pointsTitle: 'Those points',
          points: ['Computers', 'Servers', 'User accounts', 'Network connections', 'Services that face the internet'],
          note: 'New Wave IT uses regular vulnerability assessments and penetration testing, layered endpoint protection and network segmentation. Segmentation limits how far an intruder can move after getting into one device.',
        },
      ],
      cards: [
        { icon: AlertTriangle, title: 'Vulnerability Assessment & Penetration Testing', description: 'Regular assessments and real-world testing help reveal security gaps before they become incidents.' },
        { icon: Shield, title: 'Endpoint Protection', description: 'Layered endpoint controls support behavior-based detection, sandboxing, and automated response across devices.' },
        { icon: Lock, title: 'Network Segmentation', description: 'Isolation of critical systems and sensitive data can limit lateral movement and contain breaches.' },
      ],
      callout: 'Proactive security investments can reduce exposure and support long-term resilience.',
    },
    {
      title: 'Incident response & forensics',
      body: [
        {
          lead: 'Incident response is the work that follows a detected security incident.',
          pointsTitle: 'The stages',
          steps: true,
          points: ['Contain the incident', 'Establish what happened', 'Restore systems', 'Fix the weakness that allowed it'],
          note: 'New Wave IT covers each stage through containment procedures, digital forensics, and recovery and hardening.',
        },
      ],
      cards: [
        { icon: AlertTriangle, title: 'Rapid Response', description: 'Containment procedures are ready to activate quickly to help limit damage and protect sensitive data.' },
        { icon: Eye, title: 'Digital Forensics', description: 'Evidence preservation and documentation support regulatory response and a full understanding of each incident.' },
        { icon: Users, title: 'Recovery & Hardening', description: 'After recovery, we identify root causes and help implement improvements that reduce the chance of recurrence.' },
      ],
    },
  ],
  faqs,
  relatedLinks: [
    { label: 'Seawall managed security platform', href: '/service-category/cybersecurity/seawall', description: `The optional EDR and 24/7 SOC package, ${seawallPrice()}, with every feature listed.` },
    { label: 'South Florida service areas', href: '/managed-it-services-south-florida', description: 'The three counties New Wave IT serves and the page for each area.' },
    { label: 'Managed IT services in Fort Lauderdale', href: '/managed-it-services-fort-lauderdale', description: 'Monitoring, patching, backup and endpoint protection for Fort Lauderdale and Broward County businesses.' },
    { label: 'Pricing', href: '/pricing', description: "New Wave IT's published monthly rates and a quote builder." },
    { label: 'Complete cybersecurity guide', href: '/l/cybersecurity-guide', description: 'A longer read on building a layered security program.' },
  ],
  relatedTitle: 'Seawall, areas served, pricing and the cybersecurity guide',
  ctaTitle: 'Ready to strengthen your security posture?',
  ctaDescription: 'Schedule a confidential security assessment to identify vulnerabilities and develop a practical security roadmap.',
};

// The Service node keeps the name, description and type this page has always declared.
const jsonLd = servicePageJsonLd({
  path: PATH,
  name: 'Cybersecurity Services',
  description: 'Enterprise-grade cybersecurity for South Florida businesses including endpoint protection, SIEM, penetration testing, compliance management, and an optional managed EDR and 24/7 SOC package (Seawall).',
  serviceType: 'Cybersecurity',
  areaServed: [
    { '@type': 'AdministrativeArea', name: 'South Florida' },
    { '@type': 'AdministrativeArea', name: 'Broward County' },
    { '@type': 'AdministrativeArea', name: 'Miami-Dade County' },
    { '@type': 'AdministrativeArea', name: 'Palm Beach County' },
  ],
  faqs,
});

export default function CybersecurityServicePage() {
  usePageMeta({ ...IT_PAGE_META[PATH], jsonLd });

  return <ServiceCategoryPage data={service} breadcrumbs={IT_PAGE_META[PATH].breadcrumbs} />;
}
