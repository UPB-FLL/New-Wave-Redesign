import type { ReactNode } from 'react';
import { bandGround, bandHairline, type BandTone } from './bandTone';

type SectionProps = {
  id?: string;
  tone?: BandTone;
  className?: string;
  children: ReactNode;
};

/** One page band: the same rhythm, width, and hairline everywhere on the site. */
export function Section({ id, tone = 'white', className = '', children }: SectionProps) {
  return (
    <section
      id={id}
      className={`relative z-10 border-t py-16 sm:py-20 ${bandGround(tone)} ${className}`}
      style={{ borderColor: bandHairline(tone) }}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">{children}</div>
    </section>
  );
}
