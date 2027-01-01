import { CheckList } from '../brand/CheckList';
import { CurrentField } from '../brand/CurrentField';
import { Ledger } from '../brand/Ledger';
import { SectionHeading } from '../brand/SectionHeading';

const frameworks = [
  { name: 'HIPAA', fullName: 'Health Insurance Portability and Accountability Act', description: 'Healthcare data protection', industries: ['Healthcare', 'Insurance', 'Pharma'], features: ['PHI encryption at rest & in transit', 'Audit logging & access controls', 'Breach notification protocols'] },
  { name: 'PCI-DSS', fullName: 'Payment Card Industry Data Security Standard', description: 'Payment processing security', industries: ['Retail', 'E-commerce', 'Hospitality'], features: ['Card data tokenization', 'Network segmentation', 'Quarterly vulnerability scans'] },
  { name: 'SOC 2', fullName: 'Service Organization Control 2', description: 'Trust services criteria', industries: ['SaaS', 'Cloud Services', 'B2B'], features: ['Type I & Type II audit prep', 'Continuous control monitoring', 'Evidence collection automation'] },
  { name: 'GDPR', fullName: 'General Data Protection Regulation', description: 'EU data privacy compliance', industries: ['EU Operations', 'Global Companies', 'SaaS'], features: ['Data subject request handling', 'Privacy impact assessments', '72-hour breach notification'] },
  { name: 'ISO 27001', fullName: 'Information Security Management System', description: 'International security standard', industries: ['Enterprise', 'Government', 'Finance'], features: ['ISMS implementation', 'Risk treatment plans', 'Annual surveillance audits'] },
  { name: 'NIST CSF', fullName: 'NIST Cybersecurity Framework', description: 'Federal cybersecurity standard', industries: ['Government', 'Defense', 'Critical Infrastructure'], features: ['Identify, Protect, Detect, Respond, Recover', 'Maturity assessments', 'Tier-based implementation'] },
];

export default function ComplianceFrameworks() {
  return (
    <section className="relative overflow-hidden py-16 sm:py-20" style={{ background: 'var(--nw-current-navy)' }}>
      <CurrentField density="subtle" tone="dark" className="pointer-events-none absolute inset-0 h-full w-full opacity-55" />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          tone="dark"
          title="Compliance frameworks"
          description="We map your environment to the frameworks that matter for your industry, then help maintain the controls that support ongoing readiness."
        />
        <Ledger tone="dark" className="mt-10">
          {frameworks.map((framework) => (
            <article key={framework.name} className="nw-ledger-row grid gap-x-12 gap-y-3 py-6 md:grid-cols-[minmax(0,1fr)_minmax(0,2fr)]">
              <div>
                <h3 className="nw-display text-2xl text-[var(--nw-signal-cyan)]">{framework.name}</h3>
                <p className="mt-2 text-sm font-semibold text-[var(--nw-cloud-white)]">{framework.description}</p>
              </div>
              <div>
                <p className="text-sm leading-relaxed text-[var(--nw-mist-gray)]">{framework.fullName}</p>
                <p className="mt-1 text-sm leading-relaxed text-[var(--nw-mist-gray)]">Common in: {framework.industries.join(', ')}</p>
                <CheckList items={framework.features} dense columns={2} tone="dark" className="mt-4" />
              </div>
            </article>
          ))}
        </Ledger>
      </div>
    </section>
  );
}
