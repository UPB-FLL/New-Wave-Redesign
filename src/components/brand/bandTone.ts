/**
 * A band's ground. white: Pure White; base: the page's Cloud White, so the wave
 * shows through. deep and navy: the homepage's dark theme (owner, 2026-12-26:
 * the sections under the hero take the hero's colours), Deep Current and
 * Current Navy, alternated so each band reads as its own.
 */
export type BandTone = 'white' | 'base' | 'deep' | 'navy';

export function isDarkBand(tone: BandTone): boolean {
  return tone === 'deep' || tone === 'navy';
}

/** The ground class for a band; base has none (the page shows through). */
export function bandGround(tone: BandTone): string {
  if (tone === 'white') return 'bg-[var(--nw-pure-white)]';
  if (tone === 'deep') return 'bg-[var(--nw-deep-current)]';
  if (tone === 'navy') return 'bg-[var(--nw-current-navy)]';
  return '';
}

/** The hairline between bands and inside them: Mist Gray on light, a faint light line on dark. */
export function bandHairline(tone: BandTone): string {
  return isDarkBand(tone) ? 'rgba(232, 239, 241, 0.1)' : 'var(--nw-mist-gray)';
}
