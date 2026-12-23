// Page metadata for every static New Wave IT route: the one copy both the page
// (via usePageMeta) and the build-time prerender (vite.config.ts) read, so the
// raw HTML a crawler sees and the head the app sets after hydration always
// match. Pages keep their JSON-LD inline: the build render captures what each
// one passes to usePageMeta (src/lib/jsonLdCapture.ts) and writes it into the
// raw HTML too.
//
// '/' is not prerendered: the homepage is served by the index.html shell
// itself, whose head HOME_PAGE_META must match (a test compares them). Routes
// built from CMS/database data (/service/:slug, /threat/:slug, /blog/:slug)
// stay client-rendered.
//
// Each entry's `crumb` names the page in its breadcrumb trail; pages under
// /service-category/ sit below Services, and a page nested in one below its
// service too (itBreadcrumbs).

import { DEFAULT_DESCRIPTION, DEFAULT_KEYWORDS, SITE_URL, type Crumb, type PageMetaOptions } from './pageMeta';
import { PUBLISHED_RATES, SEAWALL_RATE, usd } from './publishedRates';
import { SERVICE_GUIDE_SUMMARIES, serviceGuideMeta, serviceGuidePath } from './serviceGuides';

type StaticPageMeta = Omit<PageMetaOptions, 'jsonLd'>;
type StaticPageEntry = Omit<StaticPageMeta, 'breadcrumbs'> & { crumb: string };

/** The homepage head: exactly what index.html declares, so hydration never changes it. */
export const HOME_PAGE_META: StaticPageMeta = {
  title: 'Managed IT Services & IT Support in Fort Lauderdale | New Wave IT',
  description: DEFAULT_DESCRIPTION,
  keywords: DEFAULT_KEYWORDS,
  includeSiteName: false,
  canonical: `${SITE_URL}/`,
};

/**
 * The homepage's own JSON-LD node. The WebSite, Organization, and
 * LocalBusiness nodes live in index.html; this adds only the page. One copy
 * for App.tsx's HomePage and the build render's homepage
 * (src/lib/prerenderBody.tsx), so the raw and the hydrated homepage carry the
 * same node.
 */
export const HOME_PAGE_JSON_LD = {
  '@context': 'https://schema.org',
  '@type': 'WebPage',
  '@id': `${SITE_URL}/#webpage`,
  'url': `${SITE_URL}/`,
  'name': HOME_PAGE_META.title,
  'isPartOf': { '@id': `${SITE_URL}/#website` },
  'about': { '@id': `${SITE_URL}/#business` },
  'description': HOME_PAGE_META.description,
};

export const SERVICES_CRUMB: Crumb = { name: 'Services', path: '/services' };
export const LEGAL_CRUMB: Crumb = { name: 'Legal', path: '/legal' };

/**
 * A static page's trail below Home: legal documents sit under Legal, service
 * categories under Services, and a page nested in one
 * (/service-category/cybersecurity/seawall) under its service too, when
 * `parent` names it.
 */
export function itBreadcrumbs(path: string, name: string, parent?: Crumb): Crumb[] {
  if (path.startsWith('/legal/')) return [LEGAL_CRUMB, { name, path }];
  if (!path.startsWith('/service-category/')) return [{ name, path }];
  return parent ? [SERVICES_CRUMB, parent, { name, path }] : [SERVICES_CRUMB, { name, path }];
}

function withBreadcrumbs<T extends Record<string, StaticPageEntry>>(pages: T): { [K in keyof T]: StaticPageMeta } {
  const parentOf = (path: string): Crumb | undefined => {
    const parentPath = path.slice(0, path.lastIndexOf('/'));
    const entry = parentPath.startsWith('/service-category/') ? pages[parentPath] : undefined;
    return entry ? { name: entry.crumb, path: parentPath } : undefined;
  };
  return Object.fromEntries(
    Object.entries(pages).map(([path, { crumb, ...meta }]) => [path, { ...meta, breadcrumbs: itBreadcrumbs(path, crumb, parentOf(path)) }]),
  ) as unknown as { [K in keyof T]: StaticPageMeta };
}

export const IT_PAGE_META = withBreadcrumbs({
  '/services': {
    title: 'IT Services Fort Lauderdale: Managed IT, Security & Cloud',
    description: 'Fort Lauderdale IT company for cybersecurity, 24/7 live support, cloud migration, networks, hardware repair, and fully managed IT for South Florida businesses.',
    keywords: 'IT services Fort Lauderdale, IT company South Florida, cybersecurity, cloud migration, managed IT, network infrastructure, IT support South Florida, technology services Fort Lauderdale',
    canonical: 'https://www.newwaveitfl.com/services',
    crumb: 'Services',
  },
  '/pricing': {
    title: 'Managed IT Services Pricing — Published Monthly Rates',
    // The three rates come from publishedRates.ts, so a price change is one edit there.
    description: `How much do managed IT services cost? New Wave IT publishes its monthly rates: ${usd(PUBLISHED_RATES.computer.dollars)} per computer, ${usd(PUBLISHED_RATES.user.dollars)} per user and ${usd(PUBLISHED_RATES.server.dollars)} per server. Estimate your monthly cost.`,
    keywords: 'IT services pricing Fort Lauderdale, managed IT cost South Florida, flat-rate IT services, MSP pricing, IT support cost, how much managed IT services cost, managed IT services pricing, managed IT services cost',
    canonical: 'https://www.newwaveitfl.com/pricing',
    crumb: 'Pricing',
  },
  '/contact': {
    title: 'Contact New Wave IT — Free IT Assessment Fort Lauderdale',
    description: 'Get a free IT assessment from New Wave IT in Fort Lauderdale for managed IT, cybersecurity, and cloud. Send the form, or call us 24/7.',
    keywords: 'contact IT company Fort Lauderdale, free IT assessment South Florida, IT consultation Fort Lauderdale, managed IT services quote, New Wave IT contact',
    canonical: 'https://www.newwaveitfl.com/contact',
    crumb: 'Contact',
  },
  '/why-us': {
    title: 'Why Choose New Wave IT — Trusted MSP in Fort Lauderdale',
    description: 'Flat-rate pricing, no long-term contracts, 24/7 monitoring, and a local Fort Lauderdale team. See why South Florida businesses choose New Wave IT.',
    keywords: 'best MSP Fort Lauderdale, why choose New Wave IT, IT provider comparison South Florida, flat-rate IT services',
    canonical: 'https://www.newwaveitfl.com/why-us',
    crumb: 'Why Us',
  },
  '/about': {
    title: 'About New Wave IT — Fort Lauderdale Managed IT Services',
    description: 'Meet New Wave IT: certified engineers, project managers, and technology advisors serving Fort Lauderdale and South Florida businesses.',
    keywords: 'about New Wave IT, IT company Fort Lauderdale, managed service provider South Florida, IT team Fort Lauderdale',
    canonical: 'https://www.newwaveitfl.com/about',
    crumb: 'About',
  },
  '/support': {
    title: 'IT Support - Email, Customer Login & Live Chat',
    description: 'Reach New Wave IT support by email at support@newwaveitfl.com, sign in to see your support tickets, or start a live chat that texts an on-call technician.',
    keywords: 'IT support Fort Lauderdale, support ticket portal, IT support customer login, live IT chat, New Wave IT support',
    canonical: 'https://www.newwaveitfl.com/support',
    crumb: 'Support',
  },
  '/status': {
    title: 'Service Status - New Wave IT',
    description: 'Official status pages for Microsoft 365, Google Workspace, AWS, and the other cloud services and internet providers your business depends on, in one place.',
    canonical: 'https://www.newwaveitfl.com/status',
    crumb: 'Status',
  },
  '/cybersecurity': {
    title: 'Cyber Threat Center — Ransomware, Phishing & Defenses',
    description: 'Ransomware, phishing, and insider risk: the cyber threats facing South Florida businesses, and how New Wave IT detects, defends, and keeps you compliant.',
    keywords: 'cyber threats South Florida, ransomware protection, phishing defense, threat intelligence, security compliance, cybersecurity threat center',
    canonical: 'https://www.newwaveitfl.com/cybersecurity',
    crumb: 'Threat Center',
  },
  '/codenest': {
    title: 'CodeNest - Launch Your Coding Career',
    description: 'CodeNest is a coding education program with project-based courses, real-world mentorship, and a career-ready curriculum taught by industry professionals.',
    includeSiteName: false,
    canonical: 'https://www.newwaveitfl.com/codenest',
    crumb: 'CodeNest',
  },
  '/blog': {
    title: 'IT Support Blog Fort Lauderdale - MSP Guides',
    description: 'New Wave IT blog with managed IT services, cybersecurity, cloud, Microsoft 365, network infrastructure, and IT support guidance for Fort Lauderdale businesses.',
    keywords: 'Fort Lauderdale MSP blog, IT support blog Fort Lauderdale, managed IT services guide, cybersecurity tips South Florida, Microsoft 365 support Fort Lauderdale, cloud backup planning',
    canonical: 'https://www.newwaveitfl.com/blog',
    crumb: 'Blog',
  },
  '/service-category/cybersecurity': {
    title: 'Cybersecurity Services Fort Lauderdale — SOC & Compliance',
    description: 'Cybersecurity for South Florida businesses: endpoint protection, SIEM, penetration testing, HIPAA/SOC 2 work, and optional managed EDR and a 24/7 SOC.',
    keywords: 'cybersecurity Fort Lauderdale, managed security services South Florida, threat detection Fort Lauderdale, SOC monitoring, SIEM, penetration testing South Florida, endpoint protection, HIPAA compliance IT, cybersecurity company Fort Lauderdale',
    canonical: 'https://www.newwaveitfl.com/service-category/cybersecurity',
    crumb: 'Cybersecurity',
  },
  '/service-category/cybersecurity/seawall': {
    title: 'Seawall Managed Security Platform — EDR, SOC & Zero Trust',
    description: `Seawall, New Wave IT's optional managed security package at ${usd(SEAWALL_RATE.dollars)} per ${SEAWALL_RATE.per} a month: managed EDR, a 24/7 SOC, zero trust access and SIEM.`,
    keywords: 'Seawall, Seawall security, managed security platform, managed EDR, 24/7 SOC, zero trust network access, SASE, SIEM, managed detection and response South Florida, cybersecurity Fort Lauderdale',
    canonical: 'https://www.newwaveitfl.com/service-category/cybersecurity/seawall',
    crumb: 'Seawall',
  },
  '/service-category/live-it-support': {
    title: '24/7 IT Support & Help Desk in South Florida',
    description: 'Round-the-clock IT support for South Florida businesses by phone, remote access, and on-site visits. Real technicians from a local team. New Wave IT.',
    keywords: 'IT support Fort Lauderdale, 24/7 IT help desk South Florida, technical support Fort Lauderdale, managed help desk, remote IT support, on-site IT support South Florida, IT support company Fort Lauderdale',
    canonical: 'https://www.newwaveitfl.com/service-category/live-it-support',
    crumb: '24/7 IT Support',
  },
  '/service-category/it-repair-upgrades': {
    title: 'IT Hardware Repair & Upgrades in Fort Lauderdale',
    description: 'Expert laptop, desktop, and server repair with data protection. Strategic hardware upgrades to extend equipment life and boost performance.',
    keywords: 'hardware repair, computer repair, laptop repair, server repair, hardware upgrades, SSD upgrade',
    canonical: 'https://www.newwaveitfl.com/service-category/it-repair-upgrades',
    crumb: 'IT Repair & Upgrades',
  },
  '/it-support-fort-lauderdale': {
    title: 'IT Support Fort Lauderdale — Local Help Desk & On-Site',
    description: 'IT support for Fort Lauderdale and Broward County businesses: help desk, remote and on-site support from a local office. Published rates, no long-term contract.',
    keywords: 'IT support Fort Lauderdale, Fort Lauderdale IT support, IT help desk Fort Lauderdale, on-site IT support Broward, small business IT support Fort Lauderdale',
    canonical: 'https://www.newwaveitfl.com/it-support-fort-lauderdale',
    crumb: 'IT Support Fort Lauderdale',
  },
  '/managed-it-services-fort-lauderdale': {
    title: 'Managed IT Services Fort Lauderdale — Flat-Rate MSP',
    description: 'Managed IT services in Fort Lauderdale: monitoring, patching, backup, security and help desk at published monthly rates. Local office, no long-term contract.',
    keywords: 'managed IT services Fort Lauderdale, managed service provider Fort Lauderdale, MSP Fort Lauderdale, managed IT Broward, outsourced IT Fort Lauderdale',
    canonical: 'https://www.newwaveitfl.com/managed-it-services-fort-lauderdale',
    crumb: 'Managed IT Services Fort Lauderdale',
  },
  // Miami-Dade and Palm Beach counties are served from the Fort Lauderdale
  // office; these pages give its address and never say where there is no office.
  '/managed-it-services-miami': {
    title: 'Managed IT Services & IT Support in Miami, FL',
    description: "Managed IT services and IT support for Miami and Miami-Dade County businesses from New Wave IT's Fort Lauderdale office. Published rates, no long-term contract.",
    keywords: 'managed IT services Miami, managed service provider Miami, MSP Miami, IT support Miami, IT services Miami, managed IT Miami-Dade',
    canonical: 'https://www.newwaveitfl.com/managed-it-services-miami',
    crumb: 'Managed IT Services Miami',
  },
  '/it-support-boca-raton': {
    title: 'IT Support & Managed IT Services in Boca Raton, FL',
    description: 'IT support and managed IT services for Boca Raton and south Palm Beach County businesses from New Wave IT. Published per-device rates, no long-term contract.',
    keywords: 'IT support Boca Raton, IT services Boca Raton, IT company Boca Raton, managed IT services Boca Raton, IT help desk Boca Raton, IT support Palm Beach County',
    canonical: 'https://www.newwaveitfl.com/it-support-boca-raton',
    crumb: 'IT Support Boca Raton',
  },
  '/managed-it-services-west-palm-beach': {
    title: 'Managed IT Services & IT Support in West Palm Beach',
    description: 'Managed IT services and IT support for West Palm Beach and Palm Beach County businesses from New Wave IT. Published per-device rates, no long-term contract.',
    keywords: 'managed IT services West Palm Beach, managed service provider West Palm Beach, MSP West Palm Beach, IT support West Palm Beach, IT services West Palm Beach, managed IT Palm Beach County',
    canonical: 'https://www.newwaveitfl.com/managed-it-services-west-palm-beach',
    crumb: 'Managed IT Services West Palm Beach',
  },
  '/managed-it-services-south-florida': {
    title: 'Managed IT Services & IT Support in South Florida',
    description: 'IT services for South Florida businesses from our Fort Lauderdale office: managed IT, IT support and cybersecurity across Broward, Miami-Dade and Palm Beach.',
    keywords: 'IT services South Florida, IT support South Florida, managed IT services South Florida, managed service provider South Florida, managed services South Florida, MSP South Florida, IT consulting South Florida, network support South Florida, computer services South Florida, IT support Broward County, IT support Palm Beach County',
    canonical: 'https://www.newwaveitfl.com/managed-it-services-south-florida',
    crumb: 'South Florida Service Areas',
  },
  '/service-category/managed-it-services': {
    title: 'Managed IT Services — Monitoring, Patching & Backup',
    description: 'Fully managed IT for South Florida businesses: flat-rate pricing, 24/7 monitoring, patching, and backup & disaster recovery. No long-term contracts.',
    keywords: 'managed IT services Fort Lauderdale, MSP South Florida, IT outsourcing Fort Lauderdale, managed services provider Florida, proactive IT monitoring, flat-rate IT support, IT management South Florida, outsourced IT department',
    canonical: 'https://www.newwaveitfl.com/service-category/managed-it-services',
    crumb: 'Managed IT Services',
  },
  '/service-category/cloud-solutions': {
    title: 'Cloud Migration & Microsoft 365 in Fort Lauderdale',
    description: 'Cloud migration and management for Fort Lauderdale businesses. Azure, Microsoft 365, AWS, hybrid cloud strategy, and cost optimization from New Wave IT.',
    keywords: 'cloud migration Fort Lauderdale, cloud solutions South Florida, Microsoft 365 setup Fort Lauderdale, Azure migration, cloud consulting Fort Lauderdale, hybrid cloud South Florida, cloud services MSP',
    canonical: 'https://www.newwaveitfl.com/service-category/cloud-solutions',
    crumb: 'Cloud Solutions',
  },
  '/service-category/network-infrastructure': {
    title: 'Network Infrastructure & WiFi in Fort Lauderdale',
    description: 'Business network design, structured cabling, WiFi 6, firewalls, and VPN for Fort Lauderdale and South Florida. Fast, secure, and redundant.',
    keywords: 'network infrastructure Fort Lauderdale, business WiFi South Florida, structured cabling Fort Lauderdale, firewall installation, VPN setup, network design South Florida, network security Fort Lauderdale',
    canonical: 'https://www.newwaveitfl.com/service-category/network-infrastructure',
    crumb: 'Network Infrastructure',
  },
  '/service-category/family-offices': {
    title: 'Family Office IT Services in South Florida',
    description: 'Secure IT infrastructure for family offices. Privacy-focused, compliant technology solutions for multi-generational wealth management and operations.',
    keywords: 'family office IT, wealth management technology, private network security, family enterprise IT',
    canonical: 'https://www.newwaveitfl.com/service-category/family-offices',
    crumb: 'Family Offices',
  },
  '/service-category/healthcare': {
    title: 'Healthcare IT & HIPAA Compliance in Fort Lauderdale',
    description: 'HIPAA-compliant IT for medical practices in Fort Lauderdale and South Florida: EHR integration, patient data security, telehealth support, and 24/7 monitoring.',
    keywords: 'healthcare IT Fort Lauderdale, HIPAA compliance South Florida, EHR support Fort Lauderdale, medical practice IT, HIPAA IT services, telehealth technology, healthcare cybersecurity Florida',
    canonical: 'https://www.newwaveitfl.com/service-category/healthcare',
    crumb: 'Healthcare IT',
  },
  '/service-category/luxury': {
    title: 'Luxury Property IT & Smart Home Tech, South Florida',
    description: 'Premium IT solutions for luxury properties, resorts, and high-end hospitality. Smart home automation, guest WiFi, and white-glove technical support.',
    keywords: 'luxury property IT, smart home automation, high-end WiFi, concierge technology, resort IT services',
    canonical: 'https://www.newwaveitfl.com/service-category/luxury',
    crumb: 'Luxury Properties',
  },
  '/service-category/cellular-das-and-public-safety': {
    title: 'Cellular DAS & Public Safety Coverage in South Florida',
    description: 'Distributed antenna systems for public safety agencies, emergency responders, and large venues: FirstNet integration and in-building coverage.',
    keywords: 'cellular DAS, public safety networks, FirstNet, in-building coverage, emergency communications, responder networks',
    canonical: 'https://www.newwaveitfl.com/service-category/cellular-das-and-public-safety',
    crumb: 'Cellular DAS & Public Safety',
  },
  '/groundswell': {
    title: 'GroundSwell — Partner & Staff Sign-In',
    description: 'Sign in to GroundSwell to manage prospects and clients, follow their growth audit phases, and download branded reports.',
    keywords: 'groundswell portal, groundswell partner portal, marketing audit partners, agency partners, growth audit reseller, new wave it',
    canonical: 'https://www.newwaveitfl.com/groundswell',
    crumb: 'GroundSwell',
  },
  '/privacy-policy': {
    title: 'Privacy Policy — New Wave IT',
    description: 'How New Wave IT LLC collects, uses, discloses, and protects personal information.',
    canonical: 'https://www.newwaveitfl.com/privacy-policy',
    crumb: 'Privacy Policy',
  },
  '/terms-and-conditions': {
    title: 'Terms and Conditions — New Wave IT',
    description: 'Terms governing the New Wave IT website and IT services provided by New Wave IT LLC.',
    canonical: 'https://www.newwaveitfl.com/terms-and-conditions',
    crumb: 'Terms and Conditions',
  },
  '/cookie-policy': {
    title: 'Cookie Policy — New Wave IT',
    description: 'How New Wave IT uses cookies, storage, analytics, and embedded technologies on its website.',
    canonical: 'https://www.newwaveitfl.com/cookie-policy',
    crumb: 'Cookie Policy',
  },
  '/legal': {
    title: 'Legal — Terms, Agreements & Policies',
    description: 'The current Master Services Agreement, service attachments, schedules, and website policies that govern New Wave IT LLC services.',
    canonical: 'https://www.newwaveitfl.com/legal',
    crumb: 'Legal',
  },
  '/legal/master-services-agreement': {
    title: 'Master Services Agreement — New Wave IT',
    description: 'The base agreement for New Wave IT services: Orders, fees, confidentiality, data, warranties, liability, term, and termination.',
    canonical: 'https://www.newwaveitfl.com/legal/master-services-agreement',
    crumb: 'Master Services Agreement',
  },
  '/legal/managed-it-services-attachment': {
    title: 'Service Attachment: Managed IT Services',
    description: 'Scope, inclusions, exclusions, onboarding, and responsibilities for New Wave IT managed IT and 24/7 live support plans.',
    canonical: 'https://www.newwaveitfl.com/legal/managed-it-services-attachment',
    crumb: 'Managed IT Services Attachment',
  },
  '/legal/cybersecurity-services-attachment': {
    title: 'Service Attachment: Cybersecurity Services',
    description: 'Terms for New Wave IT managed security, detection and response, awareness training, compliance assistance, and authorized security testing.',
    canonical: 'https://www.newwaveitfl.com/legal/cybersecurity-services-attachment',
    crumb: 'Cybersecurity Services Attachment',
  },
  '/legal/cloud-services-attachment': {
    title: 'Service Attachment: Cloud Services',
    description: 'Terms for New Wave IT cloud migration, tenant administration, cloud backup, and the subscriptions it provisions for customers.',
    canonical: 'https://www.newwaveitfl.com/legal/cloud-services-attachment',
    crumb: 'Cloud Services Attachment',
  },
  '/legal/project-services-attachment': {
    title: 'Service Attachment: Projects, Networks & Repairs',
    description: 'Terms for New Wave IT statements of work: cabling, networks, cellular DAS and public-safety systems, installations, and equipment repair.',
    canonical: 'https://www.newwaveitfl.com/legal/project-services-attachment',
    crumb: 'Projects, Network Infrastructure, and Repairs Attachment',
  },
  '/legal/marketing-services-attachment': {
    title: 'Service Attachment: Marketing & Digital Services',
    description: 'Terms for New Wave: Social Engineering engagements: social media, brand, website design, marketing, integration, and digital oversight.',
    canonical: 'https://www.newwaveitfl.com/legal/marketing-services-attachment',
    crumb: 'Marketing and Digital Services Attachment',
  },
  '/legal/schedule-of-services': {
    title: 'Schedule of Services — New Wave IT',
    description: 'Definitions of each New Wave IT service line and the standard terms, hours, units, and baseline an Order refers to.',
    canonical: 'https://www.newwaveitfl.com/legal/schedule-of-services',
    crumb: 'Schedule of Services',
  },
  '/legal/data-processing-agreement': {
    title: 'Data Processing Agreement — New Wave IT',
    description: 'How New Wave IT processes personal data on behalf of customers: instructions, security, subprocessors, incidents, audits, and deletion.',
    canonical: 'https://www.newwaveitfl.com/legal/data-processing-agreement',
    crumb: 'Data Processing Agreement',
  },
  '/legal/service-level-objectives': {
    title: 'Service Level Objectives — New Wave IT',
    description: 'New Wave IT priority definitions and how each is handled, coverage hours, patching and maintenance windows, and exclusions.',
    canonical: 'https://www.newwaveitfl.com/legal/service-level-objectives',
    crumb: 'Service Level Objectives',
  },
  '/legal/schedule-of-third-party-services': {
    title: 'Schedule of Third-Party Services — New Wave IT',
    description: 'The third-party platforms New Wave IT uses to deliver its services and the subscriptions it provisions for customers, and whose terms apply.',
    canonical: 'https://www.newwaveitfl.com/legal/schedule-of-third-party-services',
    crumb: 'Schedule of Third-Party Services',
  },
} satisfies Record<string, StaticPageEntry>);

export type ItPagePath = keyof typeof IT_PAGE_META;

export interface PrerenderedRoute {
  path: string;
  meta: StaticPageMeta;
}

/** Every New Wave IT URL whose <head> is prerendered at build time. */
export function prerenderedItRoutes(): PrerenderedRoute[] {
  return [
    ...Object.entries(IT_PAGE_META).map(([path, meta]) => ({ path, meta })),
    ...Object.entries(SERVICE_GUIDE_SUMMARIES).map(([slug, guide]) => ({
      path: serviceGuidePath(slug),
      meta: serviceGuideMeta(slug, guide),
    })),
  ];
}
