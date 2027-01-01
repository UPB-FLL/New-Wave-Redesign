import { AlertTriangle, GitBranch, Network, Shield, Wifi, Zap } from 'lucide-react';
import { ServiceCategoryPage, type ServiceCategoryPageData } from '../components/brand/ServiceCategoryPage';
import { faq } from '../lib/brief';
import { COUNTIES_SERVED, OFFICE_ADDRESS } from '../lib/companyFacts';
import { PUBLISHED_RATES, usd } from '../lib/publishedRates';
import { IT_PAGE_META } from '../lib/routeMeta';
import { servicePageJsonLd } from '../lib/serviceSchema';
import type { FaqItem } from '../lib/structuredData';
import { usePageMeta } from '../lib/usePageMeta';

const PATH = '/service-category/network-infrastructure';

// Network monitoring is the one part of this service on the price list. The
// figure comes from the price constants, so a price change is one edit.
const monitoringRate = `${usd(PUBLISHED_RATES.location.dollars)} per ${PUBLISHED_RATES.location.per} per month`;

// The questions the page shows, and its FAQPage node. Each answer is a Brief: the page shows its parts
// and the node states the same parts as text (faq()).
const faqs: FaqItem[] = [
  faq('What is network infrastructure?', {
    lead: "The hardware and configuration that connect a business's computers, phones, printers and servers to each other and to the internet.",
    pointsTitle: 'It includes',
    points: [
      'Cabling',
      'Switches and routers',
      'Wireless access points',
      'Firewall between office and internet',
      'Rules deciding which devices reach which systems',
    ],
    note: 'New Wave IT designs, deploys and manages business networks from its office in Fort Lauderdale.',
  }),
  faq('Does New Wave IT install network cabling and WiFi?', {
    lead: 'Yes, both.',
    facts: [
      { label: 'Cabling', value: 'Structured copper, installed with labeling and documentation' },
      { label: 'Structured', value: 'A planned, labeled layout: cables run back to a central patch panel, not added one run at a time' },
      { label: 'Wireless', value: 'WiFi 6 mesh networks, planned and deployed for the building, its users and their connected devices' },
    ],
  }),
  faq('How much does network infrastructure work cost?', {
    lead: `Network monitoring costs ${monitoringRate}. Projects get a written quote after a free IT assessment.`,
    facts: [
      { label: 'Projects', value: 'Design, cabling, WiFi and firewall' },
      { label: 'Contract', value: 'No long-term contract is required' },
      { label: 'Price list', value: 'Published in full on the pricing page' },
    ],
  }),
  faq('Is network work done on site or remotely?', {
    lead: `Both, from New Wave IT's Fort Lauderdale office, covering ${COUNTIES_SERVED}.`,
    facts: [
      { label: 'On site', value: "Cabling, wireless access points and firewalls are installed at the client's location" },
      { label: 'Remote', value: 'Monitoring and many configuration changes, once the network is in place' },
    ],
  }),
  faq('Which areas does New Wave IT serve for network infrastructure work?', {
    lead: `Businesses in ${COUNTIES_SERVED}, by on-site visit and remote support from the office.`,
    facts: [{ label: 'Office', value: `${OFFICE_ADDRESS}, in Broward County` }],
  }),
  faq('How do I start a network project with New Wave IT?', {
    lead: 'Start with a free IT assessment. A written quote and onboarding follow, with a dedicated project manager on each engagement.',
    facts: [
      { label: 'Call', value: '(561) 564-1846' },
      { label: 'Email', value: 'support@newwaveitfl.com' },
      { label: 'Hours', value: 'Monday to Friday, 8am to 6pm, with a 24/7 emergency line' },
    ],
  }),
];

const service: ServiceCategoryPageData = {
  icon: Network,
  name: 'Network Infrastructure',
  heroTitle: 'Network infrastructure designed for continuity',
  description: 'Modern network design, deployment, and management for enterprise reliability.',
  heroDescription: 'Build fast, secure, and resilient connections from the physical layer through remote access.',
  overviewTitle: 'What does business network infrastructure work cover?',
  details: {
    lead: 'The design, deployment and management of an office network.',
    pointsTitle: 'A project can include',
    points: [
      'Fiber installation and structured copper cabling',
      'WiFi 6 wireless and VPN remote access',
      'Firewall configuration and intrusion prevention',
      'Network segmentation with VLANs',
      'Network monitoring once everything is in place',
    ],
    note: `New Wave IT, a managed IT services provider based in South Florida, serves businesses in ${COUNTIES_SERVED}, designing fast, secure networks with appropriate redundancy.`,
  },
  overviewBody: [
    {
      lead: 'New Wave IT designs networks in well-defined layers, which makes them easier to operate and to change later.',
      points: [
        'Access: where computers, phones and wireless access points connect',
        'Distribution: joins those connections together',
        'Core: the backbone that carries traffic between them',
      ],
      facts: [
        { label: 'Redundancy', value: 'Planned in the design with failover, so a common point of failure has less impact' },
        { label: 'Security', value: 'Part of the design, not added afterward: firewall policy and intrusion prevention aligned with the network' },
        { label: 'VLANs', value: 'Separate critical systems, users and guest traffic' },
        { label: 'Rules', value: 'Access rules give the right systems the right connectivity' },
        { label: 'Partner', value: 'Cisco and Microsoft' },
      ],
    },
    {
      pointsTitle: 'Once a network is running, monitoring shows',
      points: [
        'Its health, availability and device status',
        'Performance trends that support capacity planning',
        'Which improvements matter most',
      ],
      facts: [
        { label: 'Monitoring', value: `${monitoringRate} on New Wave IT's published price list` },
        { label: 'Projects', value: 'Design, cabling, WiFi and firewall: a written quote after a free IT assessment' },
        { label: 'Office', value: OFFICE_ADDRESS },
        { label: 'Serves', value: `${COUNTIES_SERVED}, on site and remotely` },
      ],
    },
  ],
  highlights: ['Network architecture & design', 'Fiber cabling & installation', 'WiFi 6 mesh deployment', 'Firewall & intrusion prevention', 'Network segmentation & VLANs', 'VPN & remote access', 'Redundancy & failover', 'Network monitoring & analytics'],
  seoLink: '/l/network-infrastructure-guide',
  assessmentLabel: 'Plan your network',
  featureTitle: 'Network architecture principles',
  featureCards: [
    { icon: Network, title: 'Layered Architecture', description: 'Well-defined core, distribution, and access layers make the environment easier to operate and evolve.' },
    { icon: GitBranch, title: 'Redundancy', description: 'Thoughtful redundancy and failover planning reduce the impact of common points of failure.' },
    { icon: Shield, title: 'Security', description: 'Security controls are considered throughout design, not added as an afterthought.' },
  ],
  sections: [
    {
      title: 'Cabling & connectivity',
      cards: [
        { icon: Zap, title: 'Fiber Infrastructure', description: 'High-capacity fiber design and installation for facilities that need performance and room to grow.' },
        { icon: Network, title: 'Copper Cabling', description: 'Structured copper cabling, labeling, and documentation for dependable access-layer connectivity.' },
      ],
    },
    {
      title: 'Wireless & remote access',
      cards: [
        { icon: Wifi, title: 'WiFi 6 Mesh Networks', description: 'Modern wireless coverage planning for buildings, users, and connected devices.' },
        { icon: GitBranch, title: 'VPN & Remote Access', description: 'Secure remote access that gives employees and partners appropriate connectivity from outside the office.' },
      ],
    },
    {
      title: 'Network security',
      cards: [
        { icon: Shield, title: 'Firewall & Intrusion Prevention', description: 'Firewall policy, inspection, and intrusion prevention aligned with the network design.' },
        { icon: Network, title: 'Network Segmentation', description: 'Segmentation and VLAN strategy help separate critical systems, users, and guest traffic.' },
        { icon: AlertTriangle, title: 'Access Control Lists', description: 'Purposeful access rules give the right systems the right connectivity, with less unnecessary exposure.' },
      ],
    },
    {
      title: 'Network monitoring & optimization',
      cards: [
        { icon: Network, title: 'Real-Time Monitoring', description: 'Visibility into network health, availability, and device status helps teams respond with context.' },
        { icon: GitBranch, title: 'Performance Analytics', description: 'Performance trends support capacity planning and prioritize the improvements that matter most.' },
      ],
    },
  ],
  faqs,
  relatedLinks: [
    { label: 'Managed IT services in South Florida', href: '/managed-it-services-south-florida', description: 'The three counties New Wave IT serves from Fort Lauderdale, with links to each local page.' },
    { label: 'IT support in Fort Lauderdale', href: '/it-support-fort-lauderdale', description: 'Help desk, remote and on-site support for Fort Lauderdale and Broward County businesses.' },
    { label: 'Pricing', href: '/pricing', description: 'The published monthly rates, including the per-location rate for network monitoring.' },
    { label: 'Network infrastructure design guide', href: '/l/network-infrastructure-guide', description: 'A longer read on network design principles, security architecture and wireless planning.' },
  ],
  ctaTitle: 'Ready to improve your network foundation?',
  ctaDescription: 'Talk with New Wave IT about a network design that supports secure access, performance, and business continuity.',
};

const jsonLd = servicePageJsonLd({
  path: PATH,
  name: 'Network Infrastructure & Design',
  description: 'Business network design, structured cabling, WiFi 6, firewall deployment, and VPN solutions for South Florida businesses.',
  serviceType: 'Network Infrastructure',
  areaServed: [
    { '@type': 'AdministrativeArea', name: 'South Florida' },
    { '@type': 'AdministrativeArea', name: 'Broward County' },
    { '@type': 'AdministrativeArea', name: 'Miami-Dade County' },
    { '@type': 'AdministrativeArea', name: 'Palm Beach County' },
  ],
  faqs,
});

export default function NetworkInfrastructureServicePage() {
  usePageMeta({ ...IT_PAGE_META[PATH], jsonLd });

  return <ServiceCategoryPage data={service} breadcrumbs={IT_PAGE_META[PATH].breadcrumbs} />;
}
