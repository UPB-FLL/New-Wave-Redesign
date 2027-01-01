import { Ledger, LedgerRow } from '../brand/Ledger';
import { SectionHeading } from '../brand/SectionHeading';

const steps: { title: string; description: string; duration: string }[] = [
  { title: 'Security Assessment', description: 'A comprehensive review of the environment to identify gaps, vulnerabilities, and compliance risks.', duration: 'Week 1' },
  { title: 'Custom Roadmap', description: 'A prioritized remediation plan tailored to your risk, regulatory requirements, and budget.', duration: 'Week 1-2' },
  { title: 'Deploy & Configure', description: 'Certified engineers handle implementation with continuity planning and clear communication.', duration: 'Week 2-4' },
  { title: 'Monitor & Optimize', description: 'Continuous monitoring, regular reviews, and evolving defense practices as the environment changes.', duration: 'Ongoing' },
];

export default function SecurityProcess() {
  return (
    <section className="relative z-10 border-t bg-[var(--nw-pure-white)] py-16 sm:py-20" style={{ borderColor: 'var(--nw-mist-gray)' }}>
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          title="How an engagement works"
          description="A practical four-phase approach that builds protection in a deliberate, understandable way."
        />
        <Ledger as="ol" className="mt-10">
          {steps.map((step, index) => (
            <LedgerRow key={step.title} as="li" step={index + 1} title={step.title} meta={step.duration} description={step.description} />
          ))}
        </Ledger>
      </div>
    </section>
  );
}
