import { Eye, Gauge, Key, Lock, Shield, Users, type LucideIcon } from 'lucide-react';

/** The page's one next step: its header, its mid-page strip and its closing band all say this. */
export const CYBERSECURITY_ACTION = 'Get a security assessment';

/** The six services of the /cybersecurity page, in the order it lists them. Its header's picture names the first three. */
export const CYBERSECURITY_SERVICES: { icon: LucideIcon; title: string; slug: string; description: string; features: string[] }[] = [
  { icon: Shield, title: 'Network Security', slug: 'network-security', description: 'Multi-layered defense architecture for external and internal infrastructure threats.', features: ['Next-gen firewalls', 'Intrusion prevention', 'Network segmentation', 'DDoS mitigation'] },
  { icon: Eye, title: 'Threat Detection & Response', slug: 'threat-detection-response', description: 'Optional 24/7 security operations center monitoring with Seawall, with practical analytics and response support.', features: ['SIEM & SOAR', 'Incident response', 'Digital forensics', 'Threat hunting'] },
  { icon: Lock, title: 'Endpoint Protection', slug: 'endpoint-protection', description: 'Comprehensive security for laptops, mobile devices, servers, and connected equipment.', features: ['Optional managed EDR (Seawall)', 'Patch management', 'Device control', 'Mobile security'] },
  { icon: Key, title: 'Identity & Access', slug: 'identity-access', description: 'A zero-trust approach that helps the right people reach the right resources.', features: ['MFA enforcement', 'SSO integration', 'Privileged access', 'Conditional access'] },
  { icon: Gauge, title: 'Compliance & Audit', slug: 'compliance-audit', description: 'Audit preparation, compliance mapping, and ongoing monitoring for your environment.', features: ['HIPAA & PCI-DSS', 'SOC 2 readiness', 'Risk assessments', 'Audit reporting'] },
  { icon: Users, title: 'Security Awareness', slug: 'security-awareness', description: 'Ongoing education and simulated phishing programs that build confident teams.', features: ['Phishing simulations', 'Interactive training', 'Policy management', 'Reporting'] },
];
