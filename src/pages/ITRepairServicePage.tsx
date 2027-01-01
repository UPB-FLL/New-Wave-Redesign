import { Cpu, HardDrive, Shield, TrendingUp, Wrench, Zap } from 'lucide-react';
import { ServiceCategoryPage, type FaqItem, type ServiceCategoryPageData } from '../components/brand/ServiceCategoryPage';
import { faq } from '../lib/brief';
import { COMPANY_FACTS, COUNTIES_SERVED, OFFICE_ADDRESS } from '../lib/companyFacts';
import { IT_PAGE_META } from '../lib/routeMeta';
import { servicePageJsonLd } from '../lib/serviceSchema';
import { usePageMeta } from '../lib/usePageMeta';

// Repair and upgrades for business equipment. No repair price is published, so
// the page says "a written quote" and quotes none of the monthly rates: nothing
// on the site says what those rates cover for a device that needs repair.
const PATH = '/service-category/it-repair-upgrades';

// Rendered by the page and handed to the FAQPage node, so the two cannot differ. Each answer is a
// Brief: the page shows its parts and the node states the same parts as text (faq()).
const faqs: FaqItem[] = [
  faq('What is a hardware upgrade?', {
    lead: 'A hardware upgrade replaces or adds a part in a computer that still works, so that it runs better or stays in service longer.',
    pointsTitle: "New Wave IT's high-impact upgrades",
    points: [
      'Solid-state drive: can improve responsiveness and startup time',
      'More memory: gives modern workloads room to run',
      'Replacement laptop battery: supports work away from a desk',
    ],
  }),
  faq("What does New Wave IT's repair and upgrade service include?", {
    lead: 'The service covers business laptops, desktops and servers.',
    pointsTitle: 'It includes',
    points: [
      'Hardware diagnostics',
      'Component replacement and repair',
      'Data preservation and recovery',
      'Performance testing and validation before return to service',
      'Lifecycle management: planning when to repair, upgrade or replace',
    ],
  }),
  faq('How much does a business computer or server repair cost?', {
    lead: 'No price is published for repair or upgrade work: the cost depends on what has failed and which parts the job needs.',
    pointsTitle: 'So New Wave IT',
    steps: true,
    points: ['Diagnoses the issue', 'Explains the available options', 'Sets out the cost in a written quote'],
  }),
  faq('Is it better to repair or replace a business computer?', {
    lead: 'New Wave IT recommends one or the other after diagnosing the device.',
    facts: [
      { label: 'Repair', value: 'Often practical when a single component has failed, the cost is contained or recovering data is the priority' },
      { label: 'Replace', value: 'Can be better when failures compound, repair costs approach the price of new hardware or performance needs have changed' },
    ],
  }),
  faq('Is repair work done remotely or on site?', {
    lead: 'Both, depending on the job.',
    facts: [
      { label: 'On site', value: "Replacing or adding a part, which needs hands on the device. Visits come from New Wave IT's Fort Lauderdale office" },
      { label: 'Remote', value: 'Problems that can be diagnosed or fixed without touching the hardware' },
    ],
  }),
  faq('Which areas does New Wave IT cover for repairs and upgrades?', {
    lead: `Businesses in ${COUNTIES_SERVED}.`,
    facts: [
      { label: 'Cities', value: 'Such as Fort Lauderdale, Miami, Boca Raton and West Palm Beach' },
      { label: 'On site', value: `Visits in all three counties are made from the office at ${OFFICE_ADDRESS}` },
    ],
  }),
  faq('How do I request a repair or upgrade from New Wave IT?', {
    lead: 'Request a hardware review. Work begins with a diagnosis and a plan to protect the data on the device.',
    facts: [
      { label: 'Online', value: 'The contact page' },
      { label: 'Phone', value: '(561) 564-1846' },
      { label: 'Email', value: 'support@newwaveitfl.com' },
      { label: 'Hours', value: 'Monday to Friday, 8am to 6pm, with a 24/7 emergency line' },
    ],
  }),
];

const service: ServiceCategoryPageData = {
  icon: Wrench,
  name: 'IT Repair & Upgrades',
  heroTitle: 'Repair with a plan for what comes next',
  description: 'Expert hardware repair and strategic upgrades to extend equipment lifespan.',
  heroDescription: 'From laptop repair to server upgrades, we diagnose the issue and recommend the most practical path forward.',
  overviewTitle: 'What does business computer and server repair cover?',
  details: {
    lead: 'Business computer and server repair covers finding why a laptop, desktop or server failed or slowed down, replacing the faulty component and testing the machine before it returns to use.',
    pointsTitle: 'New Wave IT, a managed IT services provider',
    points: [
      'Serves businesses in South Florida',
      'Diagnoses issues, from laptop repairs to server upgrades',
      'Replaces failed components',
      'Optimizes hardware for dependable performance',
      'Upgrades hardware that still runs',
      'Recommends the most practical path: repair, upgrade or replacement',
    ],
  },
  overviewBody: [
    {
      lead: 'Every repair by New Wave IT starts with a data-safety plan, because a failed part can be replaced and the files on a business computer often cannot.',
      pointsTitle: 'On every repair, New Wave IT',
      points: [
        'Plans data preservation before replacing a component',
        'Documents the planned repair or upgrade',
        'Preserves critical files where possible',
        'Handles sensitive information with care',
        'Tests and confirms performance before return to service',
        'Returns the equipment with clear next steps',
      ],
    },
    {
      facts: [
        ...COMPANY_FACTS,
        { label: 'Pricing', value: 'By written quote, with no repair price published. The published monthly rates are on the pricing page' },
      ],
      note: 'The office is in Broward County. On-site visits are made when a job needs hands on the hardware.',
    },
  ],
  highlights: ['Comprehensive hardware diagnostics', 'Component replacement & repair', 'Data preservation & recovery', 'Performance testing & validation', 'Warranty & support coverage', 'Environmental assessment', 'Lifecycle management', 'Emergency on-site repair'],
  seoLink: '/l/it-repair-guide',
  assessmentLabel: 'Request a hardware review',
  featureTitle: 'The right time to repair or replace',
  featureCards: [
    { icon: Wrench, title: 'Repair When It Makes Sense', description: 'Repair is often practical when a single component has failed, the cost is contained, or data recovery is the priority.' },
    { icon: TrendingUp, title: 'Replace for Long-Term Value', description: 'Replacement can be the better route when failures compound, repair costs approach new hardware, or performance needs have changed.' },
    { icon: Shield, title: 'Data Safety First', description: 'Device work begins with a plan for data preservation, validation, and careful handling of sensitive information.' },
  ],
  sections: [
    {
      title: 'High-impact upgrades',
      cards: [
        { icon: HardDrive, title: 'SSD Upgrade', description: 'A solid-state drive can improve system responsiveness, startup time, and day-to-day productivity.' },
        { icon: Cpu, title: 'RAM Expansion', description: 'More memory gives modern workloads room to run and can extend the useful life of capable hardware.' },
        { icon: Zap, title: 'Battery Replacement', description: 'For laptop users, a healthy battery improves mobility and supports more reliable work away from a desk.' },
      ],
    },
    {
      title: 'Our repair process',
      ordered: true,
      items: ['Diagnose the issue and explain the available options.', 'Protect data and document the planned repair or upgrade.', 'Complete the work, validate performance, and return the equipment with clear next steps.'],
      callout: 'Every repair starts with a data-safety plan. We preserve critical files where possible and confirm performance before the device returns to service.',
    },
  ],
  faqs,
  faqTitle: 'Questions about IT repair and upgrades',
  relatedLinks: [
    { label: 'IT support in Fort Lauderdale', href: '/it-support-fort-lauderdale', description: 'Day-to-day IT support for Fort Lauderdale and Broward County offices, including the devices that need repair.' },
    { label: 'South Florida service areas', href: '/managed-it-services-south-florida', description: 'The cities New Wave IT serves in Broward, Miami-Dade and Palm Beach counties.' },
    { label: 'Pricing', href: '/pricing', description: 'The published monthly price list and a quote builder.' },
    { label: 'IT Repair & Upgrade Strategy Guide', href: '/l/it-repair-guide', description: 'A longer read on repair versus replacement, high-impact upgrades and diagnostics.' },
  ],
  ctaTitle: 'Ready to get your equipment working better?',
  ctaDescription: 'Request a hardware review and get a practical repair or upgrade recommendation from New Wave IT.',
};

// The Service node keeps the name, description and serviceType it had when it was written by hand.
const jsonLd = servicePageJsonLd({
  path: PATH,
  name: 'IT Hardware Repair & Upgrades',
  description: 'Laptop, desktop, and server repair with data protection, plus hardware upgrades that extend equipment life and improve performance for South Florida businesses.',
  serviceType: 'IT Repair & Upgrades',
  areaServed: [
    { '@type': 'AdministrativeArea', name: 'South Florida' },
    { '@type': 'AdministrativeArea', name: 'Broward County' },
    { '@type': 'AdministrativeArea', name: 'Miami-Dade County' },
    { '@type': 'AdministrativeArea', name: 'Palm Beach County' },
  ],
  faqs,
});

export default function ITRepairServicePage() {
  usePageMeta({ ...IT_PAGE_META[PATH], jsonLd });

  return <ServiceCategoryPage data={service} breadcrumbs={IT_PAGE_META[PATH].breadcrumbs} />;
}
