import { BarChart3, ClipboardCheck, Eye, Globe, Laptop, Zap } from 'lucide-react';
import type { ServicePageCard } from '../components/brand/ServiceCategoryPage';

// Seawall's features, grouped as its page shows them (src/pages/SeawallPage.tsx).
// Each part is listed on the product pages of the two products Seawall is
// built from, read 2026-12-20 (docs/geo/fact-sheet.md, section 12a). Add a part
// only once the owner confirms the client package includes it.

/** One card per group, with its parts listed under it. */
export const SEAWALL_FEATURES: ServicePageCard[] = [
  {
    icon: Laptop,
    title: 'Endpoint protection',
    description: 'Detection and response on each Windows, macOS and Linux computer and server enrolled in Seawall, with next-generation antivirus.',
    items: [
      'Managed endpoint detection and response (EDR)',
      'Next-generation antivirus with behavioral analytics',
      'Detection of malicious process behavior',
      'Detection of persistent footholds: legitimate tools abused to stay hidden',
      'Ransomware canaries that flag encryption early',
      'Detection of lateral movement between devices',
      'Real-time attack disruption',
    ],
  },
  {
    icon: Eye,
    title: '24/7 detection and response',
    description: 'A security operations center (SOC) watches Seawall around the clock, investigates what it finds and acts on confirmed threats.',
    items: [
      'Alerts reviewed by an analyst before they reach you',
      "Threat containment and removal of the attacker's foothold",
      'Proactive threat hunting',
      'Plain-English incident reports with remediation steps',
      'Coverage of user accounts and cloud services as well as devices',
    ],
  },
  {
    icon: Globe,
    title: 'Secure access from anywhere',
    description: 'An always-on secure connection for every user, in the office or away from it, with zero trust access rules and without the problems of a traditional VPN.',
    items: [
      'Zero trust network access',
      'Conditional and location-based access rules',
      'Secure web gateway and web content filtering',
      'Secure DNS',
      'Next-generation cloud firewall with SSL inspection',
    ],
  },
  {
    icon: BarChart3,
    title: 'Security monitoring and exposure',
    description: "Security logs gathered in one managed system, and the weak points on the business's computers found before an attacker uses them.",
    items: [
      'Managed, cloud-based SIEM (security information and event management)',
      'Anomaly detection and forensic visibility',
      'Log retention for compliance and investigations',
      'Exposed ports found and flagged',
      'Unsecured credentials stored on computers found and flagged',
    ],
  },
  {
    icon: Zap,
    title: 'Automated response',
    description: 'Playbooks that respond to common threats on their own, with a record of every action taken.',
    items: ['Recommended response playbooks', 'Custom playbooks for the business', 'Response tracking for audits'],
  },
  {
    icon: ClipboardCheck,
    title: 'Compliance and risk reporting',
    description: "Dashboards and reports that show how the business's security lines up with the frameworks it answers to.",
    items: ['Compliance dashboards and reports aligned to frameworks', 'Framework and policy documentation', 'Security, risk and compliance assessments'],
  },
];
