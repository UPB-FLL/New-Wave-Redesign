import { seawallPrice } from '../../lib/publishedRates';
import { ShieldCheck } from 'lucide-react';
import { Link } from 'react-router-dom';
import { IT_PAGE_META } from '../../lib/routeMeta';
import { PageHeader } from '../brand/PageHeader';
import { ServiceScene } from '../brand/ServiceScene';
import { CYBERSECURITY_ACTION, CYBERSECURITY_SERVICES } from './cybersecurityServices';

const credentials = ['HIPAA readiness', 'PCI-DSS readiness', 'SOC 2 audit prep', 'ISO 27001 alignment'];

export default function CybersecurityHero() {
  return (
    <PageHeader
      breadcrumbs={IT_PAGE_META['/cybersecurity'].breadcrumbs}
      title="Enterprise security without the enterprise headache."
      description={`Stop threats before they reach your business. New Wave IT combines threat detection, experienced analysts, and an optional 24/7 security operations center with managed EDR (Seawall, ${seawallPrice()}) in a program built for practical business needs.`}
      actions={
        <>
          <Link to="/contact" className="btn-primary">
            {CYBERSECURITY_ACTION}
          </Link>
          <a href="#services" className="btn-ghost-dark">Explore solutions</a>
        </>
      }
      facts={credentials}
      aside={<ServiceScene icon={ShieldCheck} nodes={CYBERSECURITY_SERVICES.map((service) => ({ icon: service.icon, label: service.title }))} />}
    />
  );
}
