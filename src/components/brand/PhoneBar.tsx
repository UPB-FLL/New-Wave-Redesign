import { useEffect, useState } from 'react';
import { Phone } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useContent } from '../../lib/useContent';

type PhoneBarProps = {
  /** The page's own action, in the same words as its header button. Without one the bar reads the header's button itself. */
  actionLabel?: string;
  actionTo?: string;
};

type Action = { label: string; to: string };

const FALLBACK: Action = { label: 'Request an assessment', to: '/contact' };
const PRIMARY = 'a.btn-primary, button.btn-primary';

/** The page's own next step: the first primary button of its header or hero, so the bar says what that button says. */
function pageAction(): Action {
  const button = [...document.querySelectorAll<HTMLElement>(`header :is(${PRIMARY}), #hero :is(${PRIMARY})`)]
    .find((element) => !element.closest('nav, [data-phone-bar]'));
  const label = button?.textContent?.trim();
  if (!button || !label) return FALLBACK;
  const href = button.getAttribute('href') ?? '';
  return { label, to: /^[/#]/.test(href) ? href : FALLBACK.to };
}

/**
 * The bar along the bottom of a phone's screen on a long page: Call, and the
 * page's one next step in the page's own words. It shows only while no other
 * primary button, form or the footer is on screen, so it never doubles a
 * button the reader can already see and never covers the footer. It is drawn
 * in the browser only (the built HTML has none), from the lg breakpoint up it
 * is not shown at all, and while it shows, focused elements scroll clear of it.
 */
export function PhoneBar({ actionLabel, actionTo }: PhoneBarProps) {
  const footer = useContent('footer');
  const phone = footer.phone || '(561) 564-1846';
  const [action, setAction] = useState<Action | null>(null);

  useEffect(() => {
    if (typeof IntersectionObserver === 'undefined') return undefined;
    const targets = [...document.querySelectorAll<HTMLElement>(`${PRIMARY}, form, footer`)]
      .filter((element) => !element.closest('nav, [data-phone-bar]'));
    if (!targets.length) return undefined;
    const onScreen = new Set<Element>();
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) onScreen.add(entry.target);
        else onScreen.delete(entry.target);
      }
      // Read the button as the bar appears: a CMS label may have arrived since the page was drawn.
      setAction(onScreen.size === 0 ? (actionLabel ? { label: actionLabel, to: actionTo ?? FALLBACK.to } : pageAction()) : null);
    });
    targets.forEach((target) => observer.observe(target));
    return () => observer.disconnect();
  }, [actionLabel, actionTo]);

  const shown = action !== null;
  useEffect(() => {
    if (!shown) return undefined;
    const root = document.documentElement;
    const before = root.style.scrollPaddingBottom;
    root.style.scrollPaddingBottom = '96px';
    return () => {
      root.style.scrollPaddingBottom = before;
    };
  }, [shown]);

  if (!action) return null;

  const actionClass = 'btn-primary min-h-[48px] min-w-0 flex-1 px-3 py-2 text-center text-sm leading-tight';
  return (
    <div className="nw-phone-bar lg:hidden" data-phone-bar data-testid="phone-bar" role="region" aria-label="Contact New Wave IT">
      <a href={`tel:${phone.replace(/\D/g, '')}`} className="btn-ghost-dark min-h-[48px] shrink-0 px-4 py-2 text-sm" aria-label={`Call ${phone}`}>
        <Phone size={16} aria-hidden="true" />
        Call
      </a>
      {action.to.startsWith('#') ? (
        <a href={action.to} className={actionClass}>{action.label}</a>
      ) : (
        <Link to={action.to} className={actionClass}>{action.label}</Link>
      )}
    </div>
  );
}
