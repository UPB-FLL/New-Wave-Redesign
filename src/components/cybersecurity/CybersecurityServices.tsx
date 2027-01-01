import { ArrowUpRight, Eye, Gauge, Key, Lock, Shield, Users, type LucideIcon } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useDetailSlugs } from '../../lib/useDetailSlugs';
import { CheckList } from '../brand/CheckList';
import { Ledger, LedgerRow } from '../brand/Ledger';
import { SectionHeading } from '../brand/SectionHeading';

const services: { icon: LucideIcon; title: string; slug: string; description: string; features: string[] }[] = [
  { icon: Shield, title: 'Network Security', slug: 'network-security', description: 'Multi-layered defense architecture for external and internal infrastructure threats.', features: ['Next-gen firewalls', 'Intrusion prevention', 'Network segmentation', 'DDoS mitigation'] },
  { icon: Eye, title: 'Threat Detection & Response', slug: 'threat-detection-response', description: 'Optional 24/7 security operations center monitoring with Seawall, with practical analytics and response support.', features: ['SIEM & SOAR', 'Incident response', 'Digital forensics', 'Threat hunting'] },
  { icon: Lock, title: 'Endpoint Protection', slug: 'endpoint-protection', description: 'Comprehensive security for laptops, mobile devices, servers, and connected equipment.', features: ['Optional managed EDR (Seawall)', 'Patch management', 'Device control', 'Mobile security'] },
  { icon: Key, title: 'Identity & Access', slug: 'identity-access', description: 'A zero-trust approach that helps the right people reach the right resources.', features: ['MFA enforcement', 'SSO integration', 'Privileged access', 'Conditional access'] },
  { icon: Gauge, title: 'Compliance & Audit', slug: 'compliance-audit', description: 'Audit preparation, compliance mapping, and ongoing monitoring for your environment.', features: ['HIPAA & PCI-DSS', 'SOC 2 readiness', 'Risk assessments', 'Audit reporting'] },
  { icon: Users, title: 'Security Awareness', slug: 'security-awareness', description: 'Ongoing education and simulated phishing programs that build confident teams.', features: ['Phishing simulations', 'Interactive training', 'Policy management', 'Reporting'] },
];

export default function CybersecurityServices() {
  // /service/:slug pages come from the CMS; a row links only to one that exists.
  const detailSlugs = useDetailSlugs('services-detail', 'services_list');

  return (
    <section id="services" className="relative z-10 scroll-mt-20 border-t bg-[var(--nw-pure-white)] py-16 sm:py-20" style={{ borderColor: 'var(--nw-mist-gray)' }}>
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          title="Security services"
          description="Six connected pillars of defense deployed and operated by experienced security engineers."
        />
        <Ledger className="mt-10">
          {services.map((service) => (
            <LedgerRow
              key={service.title}
              icon={service.icon}
              title={
                detailSlugs.has(service.slug) ? (
                  <Link to={`/service/${service.slug}`} className="group inline-flex items-center gap-1.5 transition-colors hover:text-[var(--nw-tide-blue)]">
                    {service.title}
                    <ArrowUpRight size={18} className="shrink-0 text-[var(--nw-slate)] transition-colors group-hover:text-[var(--nw-tide-blue)]" aria-hidden="true" />
                  </Link>
                ) : (
                  service.title
                )
              }
              description={service.description}
            >
              <CheckList items={service.features} dense columns={2} className="mt-4" />
            </LedgerRow>
          ))}
        </Ledger>
      </div>
    </section>
  );
}
