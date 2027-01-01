import { Link } from 'react-router-dom';
import { useDetailSlugs } from '../../lib/useDetailSlugs';
import { CheckList } from '../brand/CheckList';
import { Ledger, LedgerRow } from '../brand/Ledger';
import { SectionHeading } from '../brand/SectionHeading';
import { CYBERSECURITY_SERVICES } from './cybersecurityServices';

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
          {CYBERSECURITY_SERVICES.map((service) => (
            <LedgerRow
              key={service.title}
              icon={service.icon}
              title={
                detailSlugs.has(service.slug) ? (
                  <Link to={`/service/${service.slug}`} className="nw-link transition-colors hover:text-[var(--nw-tide-blue)]">
                    {service.title}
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
