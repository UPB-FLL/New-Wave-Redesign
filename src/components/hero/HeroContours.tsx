import { useEffect, useMemo, useRef } from 'react';
import { CONTOUR_VIEWBOX, contourLines } from './heroContours';
import './heroScene.css';

/**
 * The hero's ground: contour lines that drift slowly and lean a little away
 * from the mouse. Decorative; still when motion is off (`motion` false, or the
 * reader's reduced-motion setting, which the stylesheet also honours).
 */
export function HeroContours({ motion }: { motion: boolean }) {
  const ref = useRef<HTMLDivElement>(null);
  const lines = useMemo(() => contourLines(), []);
  const near = lines.filter((_, index) => index % 2 === 0);
  const far = lines.filter((_, index) => index % 2 === 1);

  useEffect(() => {
    const element = ref.current;
    if (!motion || !element) return undefined;
    if (typeof window.matchMedia === 'function' && !window.matchMedia('(pointer: fine)').matches) return undefined;
    let frame = 0;
    const onMove = (event: PointerEvent) => {
      if (event.pointerType && event.pointerType !== 'mouse') return;
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        element.style.setProperty('--nw-hero-px', (event.clientX / window.innerWidth - 0.5).toFixed(3));
        element.style.setProperty('--nw-hero-py', (event.clientY / window.innerHeight - 0.5).toFixed(3));
      });
    };
    window.addEventListener('pointermove', onMove, { passive: true });
    return () => {
      window.removeEventListener('pointermove', onMove);
      cancelAnimationFrame(frame);
    };
  }, [motion]);

  return (
    <div
      ref={ref}
      data-testid="hero-contours"
      data-motion={motion ? 'on' : 'off'}
      aria-hidden="true"
      className="nw-hero-contours pointer-events-none absolute inset-0"
    >
      <svg
        viewBox={`0 0 ${CONTOUR_VIEWBOX.width} ${CONTOUR_VIEWBOX.height}`}
        preserveAspectRatio="xMidYMid slice"
        className="h-full w-full"
        focusable="false"
      >
        <g className="nw-hero-contours-layer nw-hero-contours-far">
          <g className="nw-hero-drift-b">
            {far.map((line) => (
              <path key={line.d} d={line.d} className={`nw-hero-contour tone-${line.tone}`} />
            ))}
          </g>
        </g>
        <g className="nw-hero-contours-layer nw-hero-contours-near">
          <g className="nw-hero-drift-a">
            {near.map((line) => (
              <path key={line.d} d={line.d} className={`nw-hero-contour tone-${line.tone}`} />
            ))}
          </g>
        </g>
      </svg>
    </div>
  );
}
