import { Phone } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useContent } from '../../lib/useContent';

/** The strip's sentence on every page that does not write its own: no promise, no figure. */
const STRIP_TEXT = 'See how this would work for your business.';

type CtaStripProps = {
  /** One plain sentence: no promise, no figure. */
  text?: string;
  actionLabel?: string;
  actionTo?: string;
};

/**
 * A slim navy band between two sections of a long page: the page's one next
 * step again, and the number to call, so a reader is never screens away from
 * either. It has no heading of its own (the page's outline stays as it was),
 * and a light runs along its top edge toward the button every few seconds.
 * It repeats on many pages, so it is an aside marked data-nosnippet: a reader
 * that files text under headings skips it, search engines keep it out of a
 * result's snippet and llms-full.txt leaves it out.
 */
export function CtaStrip({ text = STRIP_TEXT, actionLabel = 'Request an assessment', actionTo = '/contact' }: CtaStripProps) {
  // The footer's section: every page already loads it for the footer itself.
  const footer = useContent('footer');
  const phone = footer.phone || '(561) 564-1846';

  return (
    <aside className="nw-cta-strip relative z-10 overflow-hidden" data-testid="cta-strip" data-nosnippet="" aria-label="Next step" style={{ background: 'var(--nw-current-navy)' }}>
      <span className="nw-cta-strip-light" aria-hidden="true" />
      <div className="mx-auto flex max-w-7xl flex-col gap-5 px-4 py-8 sm:px-6 lg:flex-row lg:items-center lg:justify-between lg:px-8">
        <p className="nw-display text-xl leading-snug text-[var(--nw-cloud-white)] sm:text-2xl">{text}</p>
        <div className="flex shrink-0 flex-col gap-3 sm:flex-row">
          <Link to={actionTo} className="btn-primary">
            {actionLabel}
          </Link>
          <a href={`tel:${phone.replace(/\D/g, '')}`} className="btn-ghost-dark">
            <Phone size={16} aria-hidden="true" />
            {phone}
          </a>
        </div>
      </div>
    </aside>
  );
}
