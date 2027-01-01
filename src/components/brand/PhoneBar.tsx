import { useEffect, useState } from 'react';
import { Phone } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useContent } from '../../lib/useContent';

type PhoneBarProps = {
  /** The page's own action, in the same words as its header button. */
  actionLabel?: string;
  actionTo?: string;
};

/**
 * The bar along the bottom of a phone's screen on a long page: Call, and the
 * page's one next step. It shows only while no other primary button, form or
 * the footer is on screen, so it never doubles a button the reader can already
 * see and never covers the footer. It is drawn in the browser only (the built
 * HTML has none), from the lg breakpoint up it is not shown at all, and while
 * it shows, focused elements scroll clear of it.
 */
export function PhoneBar({ actionLabel = 'Request an assessment', actionTo = '/contact' }: PhoneBarProps) {
  const footer = useContent('footer');
  const phone = footer.phone || '(561) 564-1846';
  const [shown, setShown] = useState(false);

  useEffect(() => {
    if (typeof IntersectionObserver === 'undefined') return undefined;
    const targets = [...document.querySelectorAll<HTMLElement>('a.btn-primary, button.btn-primary, form, footer')]
      .filter((element) => !element.closest('nav, [data-phone-bar]'));
    if (!targets.length) return undefined;
    const onScreen = new Set<Element>();
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) onScreen.add(entry.target);
        else onScreen.delete(entry.target);
      }
      setShown(onScreen.size === 0);
    });
    targets.forEach((target) => observer.observe(target));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!shown) return undefined;
    const root = document.documentElement;
    const before = root.style.scrollPaddingBottom;
    root.style.scrollPaddingBottom = '96px';
    return () => {
      root.style.scrollPaddingBottom = before;
    };
  }, [shown]);

  if (!shown) return null;

  return (
    <div className="nw-phone-bar lg:hidden" data-phone-bar data-testid="phone-bar" role="region" aria-label="Contact New Wave IT">
      <a href={`tel:${phone.replace(/\D/g, '')}`} className="btn-ghost-dark min-h-[48px] shrink-0 px-4 py-2 text-sm" aria-label={`Call ${phone}`}>
        <Phone size={16} aria-hidden="true" />
        Call
      </a>
      <Link to={actionTo} className="btn-primary min-h-[48px] min-w-0 flex-1 px-3 py-2 text-center text-sm leading-tight">
        {actionLabel}
      </Link>
    </div>
  );
}
