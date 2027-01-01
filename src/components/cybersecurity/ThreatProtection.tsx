import { AlertTriangle, Bug, CheckCircle, Lock, Mail, ShieldOff, Wifi, Zap, type LucideIcon } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useDetailSlugs } from '../../lib/useDetailSlugs';
import { Ledger, LedgerRow } from '../brand/Ledger';
import { SectionHeading } from '../brand/SectionHeading';

type Threat = {
  icon: LucideIcon;
  name: string;
  slug: string;
  severity: 'Critical' | 'High' | 'Medium';
  description: string;
};

// No figures on these rows (detection rates, volumes, timings): the owner's
// rule is that the site states none it cannot back up.
const threats: Threat[] = [
  { icon: Bug, name: 'Ransomware', slug: 'ransomware', severity: 'Critical', description: 'Behavior analysis can identify encryption attempts and isolate affected endpoints quickly.' },
  { icon: Mail, name: 'Phishing', slug: 'phishing', severity: 'High', description: 'Email defenses can combine URL rewriting, attachment sandboxing, and impersonation detection.' },
  { icon: AlertTriangle, name: 'DDoS Attacks', slug: 'ddos-attacks', severity: 'High', description: 'Layered mitigation with edge-network filtering and automatic traffic scrubbing.' },
  { icon: Lock, name: 'Data Breaches', slug: 'data-breaches', severity: 'Critical', description: 'Encryption, DLP policies, and monitoring for sensitive data flows.' },
  { icon: Zap, name: 'Zero-Day Exploits', slug: 'zero-day-exploits', severity: 'Critical', description: 'Behavioral detection can recognize unfamiliar attack patterns before traditional signatures exist.' },
  { icon: ShieldOff, name: 'Insider Threats', slug: 'insider-threats', severity: 'Medium', description: 'User behavior analytics can flag anomalous access patterns and policy violations.' },
  { icon: Wifi, name: 'Network Intrusions', slug: 'network-intrusions', severity: 'High', description: 'Next-generation firewalls with deep packet inspection and intrusion prevention.' },
  { icon: CheckCircle, name: 'Compliance Violations', slug: 'compliance-violations', severity: 'Medium', description: 'Automated reviews can map an environment to HIPAA, PCI-DSS, SOC 2, and GDPR requirements.' },
];

export default function ThreatProtection() {
  // /threat/:slug pages come from the CMS; a row links only to one that exists.
  const detailSlugs = useDetailSlugs('threats-detail', 'threats_list');

  return (
    <section className="relative z-10 border-t py-16 sm:py-20" style={{ borderColor: 'var(--nw-mist-gray)' }}>
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          title="Threats we protect against"
          description="A practical view of common risks facing businesses and the safeguards that help address them."
        />
        <Ledger columns={2} className="mt-10">
          {threats.map((threat) => (
            <LedgerRow
              key={threat.name}
              layout="stacked"
              icon={threat.icon}
              title={
                detailSlugs.has(threat.slug) ? (
                  <Link to={`/threat/${threat.slug}`} className="transition-colors hover:text-[var(--nw-tide-blue)]">{threat.name}</Link>
                ) : (
                  threat.name
                )
              }
              meta={`${threat.severity} risk`}
              description={threat.description}
            />
          ))}
        </Ledger>
      </div>
    </section>
  );
}
