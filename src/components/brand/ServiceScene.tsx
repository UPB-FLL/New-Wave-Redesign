import { useCallback, useEffect, useRef, useState } from 'react';
import type { LucideIcon } from 'lucide-react';
import { CYCLE_MS } from '../hero/heroPillars';
import { useMotionAllowed } from '../hero/useMotionAllowed';
import './serviceScene.css';

export type ServiceSceneNode = { icon: LucideIcon; label: string };

const HUB = { x: 62, y: 130, r: 36 };
const NODE = { x: 256, r: 24 };
/** The three parts sit on the centres of three equal rows, so the labels beside the drawing line up with them. */
const ROWS = [43.3, 130, 216.7] as const;
/** One current from the service to each part. */
const PATHS = [
  `M98 118 C 150 104, 168 ${ROWS[0]}, 232 ${ROWS[0]}`,
  'M98 130 C 140 122, 190 138, 232 130',
  `M98 142 C 150 156, 168 ${ROWS[2]}, 232 ${ROWS[2]}`,
] as const;

type ServiceSceneProps = {
  /** The page's own icon, at the centre of the picture. */
  icon: LucideIcon;
  /** Three parts of the service, in the page's own words (its first three feature names). */
  nodes: readonly ServiceSceneNode[];
};

/**
 * The moving picture in a service page's header, in the manner of the
 * homepage hero's: the service on the left sends packets down a current to
 * each of three parts, and the light moves from part to part. Pointing at a
 * part holds the light on it. The picture repeats names the page states below
 * it, so it is hidden from assistive technology and left out of llms-full.txt;
 * it holds still on the build render, on the first browser render and when
 * the reader asks for reduced motion, and pauses while it is off screen.
 */
export function ServiceScene({ icon: Icon, nodes }: ServiceSceneProps) {
  const motion = useMotionAllowed();
  const [active, setActive] = useState(0);
  const [held, setHeld] = useState(false);
  const [visible, setVisible] = useState(true);
  const rootRef = useRef<HTMLDivElement>(null);
  const svgRef = useRef<SVGSVGElement>(null);

  useEffect(() => {
    const element = rootRef.current;
    if (!element || typeof IntersectionObserver === 'undefined') return undefined;
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting));
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const svg = svgRef.current;
    if (!svg || !motion) return;
    if (visible) svg.unpauseAnimations?.();
    else svg.pauseAnimations?.();
  }, [motion, visible]);

  useEffect(() => {
    if (!motion || held || !visible) return undefined;
    const timer = window.setInterval(() => setActive((index) => (index + 1) % 3), CYCLE_MS);
    return () => window.clearInterval(timer);
  }, [motion, held, visible]);

  const hold = useCallback((index: number) => {
    setActive(index);
    setHeld(true);
  }, []);
  const release = useCallback(() => setHeld(false), []);

  const parts = nodes.slice(0, 3);
  if (parts.length < 3) return null;

  return (
    <div
      ref={rootRef}
      className="nw-service-scene"
      data-testid="service-scene"
      data-motion={motion ? 'on' : 'off'}
      data-visible={visible ? 'yes' : 'no'}
      aria-hidden="true"
    >
      <svg ref={svgRef} viewBox="0 0 284 260" className="nw-service-diagram" focusable="false">
        <defs>
          <pattern id="nw-service-dots" width="16" height="16" patternUnits="userSpaceOnUse">
            <circle cx="1" cy="1" r="0.9" />
          </pattern>
        </defs>
        <rect width="284" height="260" className="nw-service-dots" fill="url(#nw-service-dots)" />

        {PATHS.map((d, index) => (
          <path key={d} d={d} className="nw-service-link" data-active={active === index || undefined} />
        ))}

        {motion && PATHS.map((d, index) => {
          const on = active === index;
          const duration = on ? '1.8s' : '3.6s';
          return (
            <g key={`${index}-${on ? 'on' : 'off'}`} className="nw-service-packets" data-active={on || undefined}>
              <circle r="2.8">
                <animateMotion dur={duration} repeatCount="indefinite" path={d} />
              </circle>
              <circle r="2.2">
                <animateMotion dur={duration} begin={on ? '0.9s' : '1.8s'} repeatCount="indefinite" path={d} />
              </circle>
            </g>
          );
        })}

        <g className="nw-service-hub">
          {motion && (
            <>
              <circle className="nw-service-ping" cx={HUB.x} cy={HUB.y} r={HUB.r} />
              <circle className="nw-service-ping nw-service-ping-late" cx={HUB.x} cy={HUB.y} r={HUB.r} />
            </>
          )}
          <circle className="nw-service-hub-disc" cx={HUB.x} cy={HUB.y} r={HUB.r} />
          <Icon x={HUB.x - 15} y={HUB.y - 15} width={30} height={30} strokeWidth={1.6} className="nw-service-hub-icon" />
        </g>

        {parts.map((part, index) => {
          const on = active === index;
          const PartIcon = part.icon;
          return (
            <g
              key={part.label}
              className="nw-service-node"
              data-active={on || undefined}
              onMouseEnter={() => hold(index)}
              onMouseLeave={release}
            >
              <circle className="nw-service-halo" cx={NODE.x} cy={ROWS[index]} r={NODE.r + 8} />
              <circle className="nw-service-node-disc" cx={NODE.x} cy={ROWS[index]} r={NODE.r} />
              <PartIcon x={NODE.x - 11} y={ROWS[index] - 11} width={22} height={22} strokeWidth={1.7} className="nw-service-node-icon" />
            </g>
          );
        })}
      </svg>

      <ul className="nw-service-parts">
        {parts.map((part, index) => (
          <li key={part.label} data-active={active === index || undefined} onMouseEnter={() => hold(index)} onMouseLeave={release}>
            <span>{part.label}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
