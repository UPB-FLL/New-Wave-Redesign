import { Link } from 'react-router-dom';
import type { Brief, Fact } from '../../lib/brief';
import { RATE_UNIT_NOTE, rateRows } from '../../lib/publishedRates';

/**
 * The six published monthly rates as a list: the figure, then what one unit
 * is. Read in order each row says what the rates sentence says. Away from
 * /pricing it ends with the way to the quote builder.
 */
export function RateList({ columns = 2, estimateLink = true }: { columns?: 1 | 2; estimateLink?: boolean }) {
  return (
    <div data-testid="rate-list">
      <ul className="nw-rates" data-columns={columns}>
        {rateRows().map((row) => (
          <li key={row.key}>
            <strong>{row.price}</strong>{' '}
            <span>
              {row.unit}
              {row.detail ? <> <small>{row.detail}</small></> : null}
            </span>
          </li>
        ))}
      </ul>
      <p className="nw-note">
        {RATE_UNIT_NOTE}
        {estimateLink ? (
          <>
            {' '}
            <Link to="/pricing#estimate" className="nw-link font-semibold text-[var(--nw-tide-blue)] transition-colors hover:text-[var(--nw-current-navy)]">
              Build your estimate
            </Link>
          </>
        ) : null}
      </p>
    </div>
  );
}

/** Labelled facts as rows: the label, then the fact. llms-full.txt writes a row as one line ("Hours: ..."). */
export function FactList({ facts }: { facts: readonly Fact[] }) {
  return (
    <dl className="nw-facts">
      {facts.map((fact) => (
        <div key={fact.label} data-fact="">
          <dt>{fact.label}</dt>
          <dd>{fact.value}</dd>
        </div>
      ))}
    </dl>
  );
}

type BriefBlockProps = {
  brief: Brief;
  /** `answer` sits under a question, in the text column; `section` opens a section. */
  variant?: 'section' | 'answer';
  /** The column is narrow (beside a section's rows), so lists keep to one column. */
  narrow?: boolean;
  className?: string;
};

/**
 * A Brief as the page shows it: the sentence that answers, then the rate
 * list, the points, the facts and a closing line. lib/brief.ts writes the same
 * parts as one string for the FAQPage node.
 */
export function BriefBlock({ brief, variant = 'section', narrow = false, className = '' }: BriefBlockProps) {
  const Points = brief.steps ? 'ol' : 'ul';
  return (
    <div className={`nw-brief nw-brief-${variant} ${className}`.trim()} data-brief="" data-narrow={narrow ? '' : undefined}>
      {brief.lead ? <p className="nw-lead">{brief.lead}</p> : null}
      {brief.rates ? <RateList columns={narrow || variant === 'answer' ? 1 : 2} /> : null}
      {brief.points?.length ? (
        <>
          {brief.pointsTitle ? <p className="nw-points-title">{brief.pointsTitle}</p> : null}
          <Points className="nw-points">
            {brief.points.map((point) => <li key={point}>{point}</li>)}
          </Points>
        </>
      ) : null}
      {brief.facts?.length ? <FactList facts={brief.facts} /> : null}
      {brief.note ? <p className="nw-note">{brief.note}</p> : null}
    </div>
  );
}
