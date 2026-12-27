import type { BandTone } from '../components/brand/bandTone';

/**
 * The grounds of the homepage's bands under the hero (owner, 2026-12-26:
 * "Update the colors and design with the new theme"). The hero and the footer
 * are Deep Current; the bands between alternate Current Navy and Deep Current.
 * App.tsx's HomePage and the build render's HomeBody (prerenderBody.tsx) both
 * read this, so the prerendered homepage and the hydrated one match. The same
 * components keep their light ground on /services and /why-us.
 */
export const HOME_BANDS = {
  services: 'navy',
  whyUs: 'deep',
  areas: 'navy',
} as const satisfies Record<string, BandTone>;
