import type { LucideIcon } from 'lucide-react';
import type { ReactNode } from 'react';

type LedgerTone = 'light' | 'dark';

type LedgerProps = {
  /** div: rows that are articles. ul: a list. ol: steps taken in order. */
  as?: 'div' | 'ul' | 'ol';
  /** Two columns of rows from the lg breakpoint, for a long list of short rows. */
  columns?: 1 | 2;
  /** dark: light lines, for a dark band. */
  tone?: LedgerTone;
  className?: string;
  children: ReactNode;
};

/**
 * Rows under hairlines, in place of a grid of boxed cards (owner, 2027-01-01:
 * "Option a", from the design audit's card-grid mockups). No box, no fill, no
 * radius and no icon tile: the list is held together by its lines.
 */
export function Ledger({ as: Tag = 'div', columns = 1, tone = 'light', className = '', children }: LedgerProps) {
  return (
    <Tag
      data-role="ledger"
      className={`nw-ledger ${tone === 'dark' ? 'nw-ledger-dark' : ''} ${columns === 2 ? 'grid lg:grid-cols-2 lg:gap-x-16' : ''} ${className}`}
    >
      {children}
    </Tag>
  );
}

type LedgerRowProps = {
  as?: 'article' | 'li' | 'div';
  heading?: 'h3' | 'h4';
  title: ReactNode;
  /** A small line icon beside the name, in place of a card's icon tile. */
  icon?: LucideIcon;
  /** The row's number, for steps taken in order: shown as 01, 02, … in place of an icon. */
  step?: number;
  /**
   * A short label with the name. A step's label (its timing) reads before the
   * name, "Week 1 · Security Assessment"; any other row's (a risk level) after it,
   * so a reader taking the page as text files it under its own heading.
   */
  meta?: ReactNode;
  description?: ReactNode;
  /**
   * wide: the name on the left, the text on the right from md (a full-width list).
   * stacked: the text under the name (a list in a narrow column).
   */
  layout?: 'wide' | 'stacked';
  tone?: LedgerTone;
  /** Anything under the description: a check list, a link. */
  children?: ReactNode;
};

export function LedgerRow({
  as: Tag = 'article',
  heading: Heading = 'h3',
  title,
  icon: Icon,
  step,
  meta,
  description,
  layout = 'wide',
  tone = 'light',
  children,
}: LedgerRowProps) {
  const dark = tone === 'dark';
  const titleText = dark ? 'text-[var(--nw-cloud-white)]' : 'text-[var(--nw-current-navy)]';
  const bodyText = dark ? 'text-[var(--nw-mist-gray)]' : 'text-[var(--nw-slate)]';
  const markText = dark ? 'text-[var(--nw-signal-cyan)]' : 'text-[var(--nw-tide-blue)]';
  const mark = Icon ? <Icon size={20} className={`mt-1 shrink-0 ${markText}`} aria-hidden="true" /> : null;
  const labelFirst = Boolean(step);
  const label = meta ? <p className={`nw-meta ${labelFirst ? 'mb-1' : 'mt-1'} text-xs ${bodyText}`}>{meta}</p> : null;

  if (layout === 'stacked') {
    return (
      <Tag className="nw-ledger-row flex gap-4 py-5">
        {mark}
        <div className="min-w-0">
          {labelFirst ? label : null}
          <Heading className={`font-bold ${titleText}`}>{title}</Heading>
          {labelFirst ? null : label}
          {description ? <p className={`mt-1 text-sm leading-relaxed ${bodyText}`}>{description}</p> : null}
          {children}
        </div>
      </Tag>
    );
  }

  return (
    <Tag
      className={`nw-ledger-row grid gap-x-12 gap-y-2 py-6 ${
        step ? 'md:grid-cols-[3.5rem_minmax(0,1fr)_minmax(0,2fr)]' : 'md:grid-cols-[minmax(0,1fr)_minmax(0,2fr)]'
      }`}
    >
      {step ? (
        <span className={`nw-display text-2xl leading-none ${markText}`} aria-hidden="true">
          {String(step).padStart(2, '0')}
        </span>
      ) : null}
      <div className="flex items-start gap-3">
        {mark}
        <div className="min-w-0">
          {labelFirst ? label : null}
          <Heading className={`text-lg font-bold ${titleText}`}>{title}</Heading>
          {labelFirst ? null : label}
        </div>
      </div>
      <div>
        {description ? <p className={`nw-measure text-base leading-relaxed ${bodyText}`}>{description}</p> : null}
        {children}
      </div>
    </Tag>
  );
}
