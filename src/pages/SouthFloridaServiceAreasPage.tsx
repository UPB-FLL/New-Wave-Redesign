import { ArrowRight, Clock, Cloud, Headphones, Mail, MapPin, Monitor, Network, Phone, ShieldCheck, Siren, Wrench, type LucideIcon } from 'lucide-react';
import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { CheckList } from '../components/brand/CheckList';
import { CtaBand } from '../components/brand/CtaBand';
import { FaqSection } from '../components/brand/FaqSection';
import { PageHeader } from '../components/brand/PageHeader';
import { Section } from '../components/brand/Section';
import { SectionHeading } from '../components/brand/SectionHeading';
import Footer from '../components/Footer';
import Navbar from '../components/Navbar';
import { PUBLISHED_RATES, seawallOptionSentence, usd, type RateKey } from '../lib/publishedRates';
import { IT_PAGE_META } from '../lib/routeMeta';
import { servicePageJsonLd, type ServiceArea } from '../lib/serviceSchema';
import type { FaqItem } from '../lib/structuredData';
import { useContent } from '../lib/useContent';
import { usePageMeta } from '../lib/usePageMeta';

// The South Florida landing page and service-area hub: the office, the three
// counties with a link to each local page, the services, the rates and how to
// start. It says where the office is and where New Wave IT works, and leaves
// it there (owner, 2026-12-23: list the office and the areas, not where there
// is no office). Every statement about the business has a row in
// docs/geo/fact-sheet.md, and every price comes from publishedRates.ts. The
// searches it is written for: docs/geo/keywords-south-florida-2026-12-23.md.
const PATH = '/managed-it-services-south-florida';

const OFFICE = { street: '710 NW 5th Ave, Suite 1072', city: 'Fort Lauderdale, FL 33311' };
const OFFICE_ADDRESS = `${OFFICE.street}, ${OFFICE.city}`;
// By address, not by the Google listing, whose pin is not at the office (fact sheet, section 2).
const DIRECTIONS_URL = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(OFFICE_ADDRESS)}`;

type County = { name: string; cities: string[]; links: { label: string; href: string }[] };

const counties: County[] = [
  {
    name: 'Broward County',
    cities: ['Fort Lauderdale', 'Hollywood', 'Pompano Beach', 'Coral Springs', 'Plantation', 'Pembroke Pines'],
    links: [
      { label: 'IT support in Fort Lauderdale', href: '/it-support-fort-lauderdale' },
      { label: 'Managed IT services in Fort Lauderdale', href: '/managed-it-services-fort-lauderdale' },
    ],
  },
  {
    name: 'Miami-Dade County',
    cities: ['Miami', 'Miami Beach', 'Coral Gables', 'Doral', 'Hialeah', 'Aventura'],
    links: [{ label: 'Managed IT services in Miami', href: '/managed-it-services-miami' }],
  },
  {
    name: 'Palm Beach County',
    cities: ['Boca Raton', 'Delray Beach', 'Boynton Beach', 'West Palm Beach', 'Palm Beach Gardens', 'Jupiter'],
    links: [
      { label: 'IT support in Boca Raton', href: '/it-support-boca-raton' },
      { label: 'Managed IT services in West Palm Beach', href: '/managed-it-services-west-palm-beach' },
    ],
  },
];

/** "Miami, Doral and Aventura" */
const listed = (names: string[]) => `${names.slice(0, -1).join(', ')} and ${names[names.length - 1]}`;

const services: { icon: LucideIcon; title: string; href: string; description: string }[] = [
  {
    icon: Monitor,
    title: 'Managed IT services',
    href: '/service-category/managed-it-services',
    description: 'We monitor, patch and back up your computers, servers and network, and plan what comes next, for a set monthly rate.',
  },
  {
    icon: Headphones,
    title: 'IT support and help desk',
    href: '/service-category/live-it-support',
    description: 'One place for your staff to take a password, email, printer or laptop problem, with every request tracked until it is solved.',
  },
  {
    icon: ShieldCheck,
    title: 'Cybersecurity',
    href: '/service-category/cybersecurity',
    description: `Threat detection, vulnerability assessment and security awareness training. ${seawallOptionSentence()}`,
  },
  {
    icon: Cloud,
    title: 'Cloud and Microsoft 365',
    href: '/service-category/cloud-solutions',
    description: 'Microsoft 365 management, cloud migration and hybrid environments, handled by the team that supports your staff.',
  },
  {
    icon: Network,
    title: 'Network support',
    href: '/service-category/network-infrastructure',
    description: 'Network design, cabling, WiFi, firewalls and remote access for one office or several.',
  },
  {
    icon: Wrench,
    title: 'Computer repair and upgrades',
    href: '/service-category/it-repair-upgrades',
    description: 'Diagnostics, repair and upgrades for laptops, desktops and servers.',
  },
];

const reasons: { title: string; description: string }[] = [
  {
    title: 'You see the price first',
    description: 'Our monthly rates are on this page. Your written quote is built from them, so you can check every line.',
  },
  {
    title: 'No long-term contract required',
    description: 'You are not asked to commit for years to find out whether we are a good fit.',
  },
  {
    title: 'One person who knows your account',
    description: 'Every client has a dedicated account manager, so you do not start from the beginning each time you call.',
  },
  {
    title: 'Certified engineers',
    description: 'The work is done by certified engineers, and New Wave IT is a Microsoft and Cisco partner.',
  },
  {
    title: 'A local, staffed office',
    description: 'You work with a South Florida team of 5 to 10 people, by remote support and on-site visits.',
  },
  {
    title: 'A line for emergencies',
    description: 'When something urgent breaks outside office hours, our emergency line is open 24/7.',
  },
];

const rates: { key: RateKey; label: string }[] = [
  { key: 'computer', label: 'Computers' },
  { key: 'user', label: 'Employees' },
  { key: 'server', label: 'Servers' },
  { key: 'location', label: 'Network monitoring' },
];

const steps = [
  'Free IT assessment. We go over your systems, support history and risks with you.',
  'Written quote. You get a price built from the published rates.',
  'Onboarding. We move you to a plan with clear owners and dates, then support your team with regular reviews.',
];

// Shown on the page and handed to the FAQPage node, so the markup states exactly what a visitor reads.
const faqs: FaqItem[] = [
  {
    question: 'What areas of South Florida does New Wave IT serve?',
    answer: `New Wave IT serves businesses in Broward, Miami-Dade and Palm Beach counties. ${counties
      .map((county) => `In ${county.name}, that includes ${listed(county.cities)}.`)
      .join(' ')}`,
  },
  {
    question: 'Where is New Wave IT located?',
    answer: `New Wave IT's office is at ${OFFICE_ADDRESS}. It is staffed Monday to Friday, 8am to 6pm, and a 24/7 emergency line covers urgent problems outside those hours.`,
  },
  {
    question: 'Is IT support remote or on site?',
    answer:
      'Both. New Wave IT fixes what it can by remote support, so your staff can get back to work without waiting for a visit. A technician comes on site for work that has to be done on the equipment itself, such as a repair, a replacement or network cabling.',
  },
  {
    question: 'What is the difference between IT services and managed IT services?',
    answer:
      'IT services is the broad term for any technology work a company does for you, including a single repair or project. Managed IT services are ongoing: a managed service provider (MSP) monitors, maintains and supports your systems for a recurring monthly fee, so problems can be found before they stop work. New Wave IT offers both.',
  },
  {
    question: 'Are managed IT services priced per user or per device?',
    answer: `New Wave IT's price list has both: ${usd(PUBLISHED_RATES.computer.dollars)} per ${PUBLISHED_RATES.computer.per} and ${usd(PUBLISHED_RATES.user.dollars)} per ${PUBLISHED_RATES.user.per}, each per month. Servers and network monitoring have their own monthly rates.`,
  },
  {
    question: 'Do I have to sign a long-term contract?',
    answer: 'No long-term contract is required for managed IT services or IT support from New Wave IT. You can go over the terms during the free IT assessment, before you accept a quote.',
  },
];

const areaServed: ServiceArea[] = counties.flatMap((county) => [
  { '@type': 'AdministrativeArea' as const, name: county.name },
  ...county.cities.map((city) => ({ '@type': 'City' as const, name: city })),
]);

// The Service and FAQPage nodes: written into the raw HTML at build time and by usePageMeta at runtime.
const jsonLd = servicePageJsonLd({
  path: PATH,
  name: 'Managed IT Services in South Florida',
  description:
    "Managed IT services, IT support and cybersecurity for businesses in Broward, Miami-Dade and Palm Beach counties, from New Wave IT's Fort Lauderdale office, at published monthly rates.",
  serviceType: 'Managed IT Services',
  areaServed,
  faqs,
});

const linkClass = 'font-semibold text-[var(--nw-tide-blue)] transition-colors hover:text-[var(--nw-current-navy)]';
const hairline = { borderColor: 'var(--nw-mist-gray)' };

function ArrowLink({ to, children }: { to: string; children: string }) {
  return (
    <Link to={to} className={`inline-flex items-center gap-1.5 text-base ${linkClass}`}>
      {children}
      <ArrowRight size={15} className="shrink-0" aria-hidden="true" />
    </Link>
  );
}

function OfficeLine({ icon: Icon, children }: { icon: LucideIcon; children: ReactNode }) {
  return (
    <li className="flex items-start gap-3 text-base leading-relaxed text-[var(--nw-current-navy)]">
      <Icon size={18} className="mt-1 shrink-0 text-[var(--nw-tide-blue)]" aria-hidden="true" />
      <div>{children}</div>
    </li>
  );
}

export default function SouthFloridaServiceAreasPage() {
  usePageMeta({ ...IT_PAGE_META[PATH], jsonLd });
  // The same phone and email the footer shows on this page.
  const footer = useContent('footer');
  const phone = footer.phone || '(561) 564-1846';
  const email = footer.email || 'support@newwaveitfl.com';
  const phoneHref = `tel:${phone.replace(/\D/g, '')}`;

  return (
    <div className="min-h-screen bg-[var(--nw-cloud-white)]">
      <Navbar />
      <PageHeader
        breadcrumbs={IT_PAGE_META[PATH].breadcrumbs}
        title="Managed IT services and IT support in South Florida"
        description="New Wave IT keeps your computers, network and data running, and gives your staff someone to call when they are not. We work with businesses across Broward, Miami-Dade and Palm Beach counties."
        actions={
          <>
            <Link to="/contact" className="btn-primary">
              Get a free IT assessment
              <ArrowRight size={17} aria-hidden="true" />
            </Link>
            <a href={phoneHref} className="btn-ghost-dark">
              <Phone size={16} aria-hidden="true" />
              Call {phone}
            </a>
          </>
        }
        facts={['Office in Fort Lauderdale', 'Published monthly rates', 'No long-term contract required']}
      />

      <main>
        <Section id="office-and-areas" tone="white">
          <SectionHeading
            title="Our office and the areas we serve"
            description="New Wave IT is a South Florida managed service provider (MSP) with its office in Fort Lauderdale. From there, our team supports businesses in Broward, Miami-Dade and Palm Beach counties, remotely and on site."
          />
          <div className="mt-10 grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
            <div className="self-start rounded-lg border p-6 sm:p-8" style={{ background: 'var(--nw-cloud-white)', ...hairline }}>
              <h3 className="text-xl font-bold text-[var(--nw-current-navy)]">Fort Lauderdale office</h3>
              <ul className="mt-5 space-y-4">
                <OfficeLine icon={MapPin}>
                  <address className="not-italic">
                    {OFFICE.street}
                    <br />
                    {OFFICE.city}
                  </address>
                  <a href={DIRECTIONS_URL} target="_blank" rel="noopener noreferrer" className={linkClass}>Get directions</a>
                </OfficeLine>
                <OfficeLine icon={Phone}>
                  <a href={phoneHref} className={linkClass}>{phone}</a>
                </OfficeLine>
                <OfficeLine icon={Mail}>
                  <a href={`mailto:${email}`} className={`break-words ${linkClass}`}>{email}</a>
                </OfficeLine>
                <OfficeLine icon={Clock}>Monday to Friday, 8am to 6pm</OfficeLine>
                <OfficeLine icon={Siren}>24/7 emergency line for urgent problems</OfficeLine>
              </ul>
            </div>
            <div>
              {counties.map((county) => (
                <div key={county.name} className="border-t py-6 first:border-t-0 first:pt-0 last:pb-0" style={hairline}>
                  <h3 className="text-xl font-bold text-[var(--nw-current-navy)]">{county.name}</h3>
                  <p className="mt-2 text-base leading-relaxed text-[var(--nw-slate)]">Including {listed(county.cities)}.</p>
                  <ul className="mt-3 flex flex-col gap-x-8 gap-y-2 sm:flex-row sm:flex-wrap">
                    {county.links.map((link) => (
                      <li key={link.href}><ArrowLink to={link.href}>{link.label}</ArrowLink></li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </Section>

        <Section id="services" tone="base">
          <SectionHeading
            title="IT services for South Florida businesses"
            description="Hand us all of your IT, or start with the part that is causing trouble."
          />
          <ul className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {services.map(({ icon: Icon, title, href, description }) => (
              <li key={href} className="rounded-lg border p-6" style={{ background: 'var(--nw-pure-white)', ...hairline }}>
                <span className="nw-icon-signal h-10 w-10"><Icon size={19} aria-hidden="true" /></span>
                <h3 className="mt-5 text-lg font-bold">
                  <Link to={href} className="text-[var(--nw-current-navy)] underline decoration-[var(--nw-signal-cyan)] decoration-2 underline-offset-4 transition-colors hover:text-[var(--nw-tide-blue)]">{title}</Link>
                </h3>
                <p className="mt-2 text-base leading-relaxed text-[var(--nw-slate)]">{description}</p>
              </li>
            ))}
          </ul>
          <p className="mt-8"><ArrowLink to="/services">See all IT services</ArrowLink></p>
        </Section>

        <Section id="why-new-wave-it" tone="white">
          <SectionHeading title="Why choose New Wave IT as your managed service provider?" />
          <ul className="mt-10 grid gap-x-10 gap-y-8 md:grid-cols-2 lg:grid-cols-3">
            {reasons.map((reason) => (
              <li key={reason.title} className="border-t-2 pt-4" style={{ borderColor: 'var(--nw-signal-cyan)' }}>
                <h3 className="text-lg font-bold text-[var(--nw-current-navy)]">{reason.title}</h3>
                <p className="mt-2 text-base leading-relaxed text-[var(--nw-slate)]">{reason.description}</p>
              </li>
            ))}
          </ul>
        </Section>

        <Section id="cost" tone="base">
          <div className="grid gap-10 lg:grid-cols-2 lg:gap-16">
            <div>
              <SectionHeading
                title="What do managed IT services cost in South Florida?"
                description="New Wave IT charges per unit, per month, from a published price list. These are the main rates; your quote depends on how many of each you have."
              />
              <p className="mt-6"><ArrowLink to="/pricing">See the full price list and build a quote</ArrowLink></p>
            </div>
            <dl className="self-start rounded-lg border px-6" style={{ background: 'var(--nw-pure-white)', ...hairline }}>
              {rates.map(({ key, label }) => (
                <div key={key} className="flex items-baseline justify-between gap-6 border-t py-4 first:border-t-0" style={hairline}>
                  <dt className="text-base font-bold text-[var(--nw-current-navy)]">{label}</dt>
                  <dd className="text-right text-base text-[var(--nw-slate)]">
                    <span className="nw-display text-xl text-[var(--nw-current-navy)]">{usd(PUBLISHED_RATES[key].dollars)}</span> per {PUBLISHED_RATES[key].per}, per month
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </Section>

        <Section id="getting-started" tone="white">
          <SectionHeading title="How getting started works" description="The assessment is free, and you see the price in writing before you decide." />
          <CheckList items={steps} ordered className="mt-8 max-w-4xl" />
        </Section>

        <FaqSection title="Questions about IT services in South Florida" items={faqs} tone="base" />

        <CtaBand
          title="Need IT support in South Florida?"
          description="Tell us what is slowing your business down. We start with a free IT assessment and follow it with a written quote."
          actionLabel="Get a free IT assessment"
        />
      </main>
      <Footer />
    </div>
  );
}
