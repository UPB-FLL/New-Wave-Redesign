import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { SEAWALL_INCLUDES, SEAWALL_RATE, seawallPrice, usd } from '../../lib/publishedRates';
import { CheckList } from '../brand/CheckList';
import { Section } from '../brand/Section';
import { SectionHeading } from '../brand/SectionHeading';

const SEAWALL_PATH = '/service-category/cybersecurity/seawall';

/** The section's title: what the package is, and that it is optional. */
const SEAWALL_PACKAGE_TITLE = 'Optional: managed EDR and a 24/7 SOC';

const TH_CLASS = 'border-b border-[var(--nw-slate)] px-3 py-3 text-left align-top text-sm font-semibold text-[var(--nw-current-navy)]';
const TD_CLASS = 'border-b border-[var(--nw-mist-gray)] px-3 py-3 align-top';

/**
 * Seawall on /pricing: the optional security package, its price per endpoint
 * and what it includes. Its price is SEAWALL_RATE, not a pricing_units row, so
 * it shows whatever the price list holds, and needs no JavaScript.
 */
export function SeawallPackage() {
  return (
    <Section id="seawall">
      <SectionHeading
        title={SEAWALL_PACKAGE_TITLE}
        description={
          `Managed endpoint detection and response (EDR) and a 24/7 security operations center (SOC) are not part of New Wave IT's monthly rates. ` +
          `They are an optional package, Seawall, at ${seawallPrice()}, where each protected computer or server is an endpoint.`
        }
      />
      <div className="mt-8 max-w-3xl overflow-x-auto">
        <table className="w-full border-collapse text-base leading-relaxed text-[var(--nw-slate)]">
          <caption className="mb-3 text-left text-sm text-[var(--nw-slate)]">Optional security package, in US dollars per month.</caption>
          <thead>
            <tr>
              <th scope="col" className={TH_CLASS}>Package</th>
              <th scope="col" className={TH_CLASS}>Billed per</th>
              <th scope="col" className={`${TH_CLASS} text-right`}>Price per month</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row" className={`${TD_CLASS} text-left font-semibold text-[var(--nw-current-navy)]`}>Seawall: managed EDR and 24/7 SOC</th>
              <td className={TD_CLASS}>Endpoint (computer or server)</td>
              <td className={`${TD_CLASS} whitespace-nowrap text-right font-semibold text-[var(--nw-current-navy)]`}>{usd(SEAWALL_RATE.dollars)}</td>
            </tr>
          </tbody>
        </table>
      </div>
      <div className="mt-8 max-w-3xl">
        <CheckList items={[...SEAWALL_INCLUDES]} />
        <Link to={SEAWALL_PATH} className="mt-6 inline-flex items-center gap-1.5 font-semibold text-[var(--nw-tide-blue)] underline decoration-[var(--nw-signal-cyan)] underline-offset-4 hover:text-[var(--nw-current-navy)]">
          See every Seawall feature
          <ArrowRight size={16} aria-hidden="true" />
        </Link>
      </div>
    </Section>
  );
}
