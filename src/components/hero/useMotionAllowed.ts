import { useEffect, useState } from 'react';

/**
 * Whether the hero may move: false on the build render and on the first
 * browser render (so hydration matches the static HTML), then true unless the
 * reader asks for reduced motion. Follows a change to that setting live.
 */
export function useMotionAllowed(): boolean {
  const [allowed, setAllowed] = useState(false);
  useEffect(() => {
    const query = typeof window.matchMedia === 'function'
      ? window.matchMedia('(prefers-reduced-motion: reduce)')
      : null;
    const update = () => setAllowed(!query?.matches);
    update();
    query?.addEventListener?.('change', update);
    return () => query?.removeEventListener?.('change', update);
  }, []);
  return allowed;
}
