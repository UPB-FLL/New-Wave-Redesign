import { Cpu, HardDrive, Shield, TrendingUp, Wrench, Zap } from 'lucide-react';
import { ServiceCategoryPage, type FaqItem, type ServiceCategoryPageData } from '../components/brand/ServiceCategoryPage';
import { faq } from '../lib/brief';
import { COMPANY_FACTS, COUNTIES_SERVED } from '../lib/companyFacts';
import { IT_PAGE_META } from '../lib/routeMeta';
import { servicePageJsonLd } from '../lib/serviceSchema';
import { usePageMeta } from '../lib/usePageMeta';

// Repair and upgrades for business equipment. No repair price is published, so
// the page says "a written quote" and quotes none of the monthly rates: nothing
// on the site says what those rates cover for a device that needs repair.
const PATH = '/service-category/it-repair-upgrades';

// Rendered by the page and handed to the FAQPage node, so the two cannot differ. Each answer is a
// Brief: the page shows its parts and the node states the same parts as text (faq()). A question a
// section already answers under its own heading is not asked again here: what the service includes
// (the highlights), and when to repair and when to replace (that section).
const faqs: FaqItem[] = [
  faq('What is a hardware upgrade?', {
    lead: 'A hardware upgrade replaces or adds a part in a computer that still works, so that it runs better or stays in service longer.',
  }),
  faq('How much does a business computer or server repair cost?', {
    lead: 'No price is published for repair or upgrade work: the cost depends on what has failed and which parts the job needs, and is set out in a written quote after the diagnosis.',
  }),
  faq('Is repair work done remotely or on site?', {
    lead: 'Both, depending on the job. Replacing or adding a part needs hands on the device, so it is done on site; problems that can be diagnosed or fixed without touching the hardware are handled remotely.',
  }),
  faq('Which areas does New Wave IT cover for repairs and upgrades?', {
    lead: `Businesses in ${COUNTIES_SERVED}, such as those in Fort Lauderdale, Miami, Boca Raton and West Palm Beach. On-site visits in all three counties are made from the Fort Lauderdale office, in Broward County.`,
  }),
  faq('How do I request a repair or upgrade from New Wave IT?', {
    lead: 'Request a hardware review on the contact page, by phone at (561) 564-1846 or by email at support@newwaveitfl.com.',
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
    note: 'New Wave IT, a managed IT services provider, does this work for businesses in South Florida.',
  },
  // The repair process, the upgrades and the repair-or-replace choice each have rows below, and the
  // price has a question, so the overview keeps the reason data comes first and the company's facts.
  overviewBody: [
    {
      lead: 'Every repair by New Wave IT starts with a data-safety plan, because a failed part can be replaced and the files on a business computer often cannot. Critical files are preserved where possible.',
    },
    {
      facts: COMPANY_FACTS,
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
