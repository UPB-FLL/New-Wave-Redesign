import { AlertTriangle, BarChart3, Eye, Lock, Shield, Users } from 'lucide-react';
import { ServiceCategoryPage, type FaqItem, type ServiceCategoryPageData } from '../components/brand/ServiceCategoryPage';
import { faq } from '../lib/brief';
import { COMPANY_FACTS, COUNTIES_SERVED } from '../lib/companyFacts';
import { seawallPrice } from '../lib/publishedRates';
import { IT_PAGE_META } from '../lib/routeMeta';
import { servicePageJsonLd } from '../lib/serviceSchema';
import { usePageMeta } from '../lib/usePageMeta';

const PATH = '/service-category/cybersecurity';

const PHONE = '(561) 564-1846';

// One list for the page and for its FAQPage node. Each answer is a Brief: the page shows its parts
// and the node states the same parts as text (faq()). What a provider does for security is the
// overview's own question, and what the service includes is the highlights and the rows, so neither
// is asked again here.
// Cybersecurity has no line of its own on the price list, and nothing says which published
// rate covers it, so the cost answer gives no figure and no unit: the price is a written quote. It is
// also the one place the page states Seawall's price, in the words SeawallPage.test.tsx looks for
// ("a client adds them with Seawall, ...").
const faqs: FaqItem[] = [
  faq('How much do cybersecurity services cost?', {
    lead: 'New Wave IT does not publish one price for cybersecurity as a whole: assessments, testing and compliance work are quoted in writing after a security assessment.',
    note: `Endpoint detection and response and a 24/7 security operations center are optional: a client adds them with Seawall, New Wave IT's managed security platform, at ${seawallPrice()}.`,
  }),
  faq('Which areas does New Wave IT serve, and is cybersecurity work done remotely or on site?', {
    lead: `Businesses in ${COUNTIES_SERVED}, by remote support and on-site visits from the Fort Lauderdale office. Monitoring and endpoint protection generally run remotely, through software installed on each device.`,
  }),
  faq('Does New Wave IT help with HIPAA, PCI-DSS or SOC 2 requirements?', {
    lead: 'Yes, by putting technical controls in place and documenting them. An IT provider does not certify a business as compliant: the business keeps responsibility for meeting each requirement.',
  }),
  faq("How does a business get started with New Wave IT's cybersecurity service?", {
    lead: 'The first step is a security assessment, which identifies vulnerabilities. A practical security roadmap, a written quote and onboarding follow.',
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
    note: "New Wave IT, an IT company in South Florida, is a managed service provider (MSP): it runs another business's IT for a recurring fee, security included. Its cybersecurity program covers each item above.",
  },
  // The company's facts as rows. How cybersecurity is priced, Seawall included, is the cost question's.
  overviewBody: [{ facts: COMPANY_FACTS }],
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
      // New Wave IT does about it (testing, endpoint protection, segmentation), so the body does not.
      body: [
        {
          lead: "An attack surface is every point where an attacker could enter a business's systems. Attack surface management is the ongoing work of finding those points and closing or protecting them.",
          pointsTitle: 'Those points',
          points: ['Computers', 'Servers', 'User accounts', 'Network connections', 'Services that face the internet'],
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
          lead: 'Incident response is the work that follows a detected security incident: containing it, establishing what happened, restoring systems and fixing the weakness that allowed it.',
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
    { label: 'Seawall managed security platform', href: '/service-category/cybersecurity/seawall', description: 'The optional EDR and 24/7 SOC package, with every feature listed.' },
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
