import { useCallback, useEffect, useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { STANDARD_CURRENT_STROKES } from '../../brand/logoPaths';
import { NEW_WAVE_COLORS } from '../../brand/tokens';
import { CYCLE_MS, HERO_PILLARS, type HeroPillarId } from './heroPillars';
import { useMotionAllowed } from './useMotionAllowed';
import './heroScene.css';

const HUB = { x: 240, y: 74, r: 34 };
const NODE_R = 30;
const MARK_COLORS = [NEW_WAVE_COLORS.signalCyan, NEW_WAVE_COLORS.continuityGreen, NEW_WAVE_COLORS.tideBlue];

function nextPillar(id: HeroPillarId): HeroPillarId {
  const index = HERO_PILLARS.findIndex((pillar) => pillar.id === id);
  return HERO_PILLARS[(index + 1) % HERO_PILLARS.length].id;
}

/** The New Wave mark: the logo's three currents, drawn in a 64-unit box. */
function WaveMark({ x, y, size }: { x: number; y: number; size: number }) {
  const scale = size / 64;
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      {STANDARD_CURRENT_STROKES.map((d, index) => (
        <path key={d} d={d} fill="none" stroke={MARK_COLORS[index]} strokeWidth={4.5} strokeLinecap="round" strokeLinejoin="round" />
      ))}
    </g>
  );
}

/**
 * The homepage hero's picture: New Wave IT at the top, its three kinds of work
 * underneath (security, IT, support), joined by currents that carry packets.
 * The rows below link to each service; pointing at or focusing one lights its
 * part of the drawing, and with nobody pointing the light moves on by itself.
 * The drawing is decorative (the rows carry the words) and holds still when
 * the reader asks for reduced motion.
 */
export function HeroScene() {
  const motion = useMotionAllowed();
  const navigate = useNavigate();
  const [active, setActive] = useState<HeroPillarId>('security');
  const [held, setHeld] = useState(false);
  const [visible, setVisible] = useState(true);
  const rootRef = useRef<HTMLElement>(null);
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
    const timer = window.setInterval(() => setActive(nextPillar), CYCLE_MS);
    return () => window.clearInterval(timer);
  }, [motion, held, visible]);

  const hold = useCallback((id: HeroPillarId) => {
    setActive(id);
    setHeld(true);
  }, []);
  const release = useCallback(() => setHeld(false), []);

  return (
    <aside
      ref={rootRef}
      className="nw-hero-scene"
      data-testid="hero-scene"
      data-motion={motion ? 'on' : 'off'}
      data-active={active}
      aria-label="Security, IT and support from one team"
    >
      <div className="nw-hero-scene-heading">
        <svg viewBox="0 0 64 64" width={44} height={44} aria-hidden="true" focusable="false">
          <WaveMark x={0} y={0} size={64} />
        </svg>
        <p>
          One local team.
          <br />
          <strong>Security, IT and support.</strong>
        </p>
      </div>

      <svg
        ref={svgRef}
        viewBox="0 0 480 268"
        className="nw-hero-diagram"
        data-testid="hero-diagram"
        aria-hidden="true"
        focusable="false"
      >
        <defs>
          <pattern id="nw-hero-dots" width="16" height="16" patternUnits="userSpaceOnUse">
            <circle cx="1" cy="1" r="0.9" />
          </pattern>
        </defs>
        <rect width="480" height="268" className="nw-hero-dots" fill="url(#nw-hero-dots)" />

        {HERO_PILLARS.map((pillar) => (
          <path
            key={pillar.id}
            d={pillar.path}
            className="nw-hero-link"
            data-pillar={pillar.id}
            data-active={active === pillar.id || undefined}
          />
        ))}

        {motion && HERO_PILLARS.map((pillar) => {
          const on = active === pillar.id;
          const duration = on ? '1.8s' : '3.6s';
          return (
            <g key={`${pillar.id}-${on ? 'on' : 'off'}`} className="nw-hero-packets" data-active={on || undefined}>
              <circle r="2.8">
                <animateMotion dur={duration} repeatCount="indefinite" path={pillar.path} />
              </circle>
              <circle r="2.2">
                <animateMotion dur={duration} repeatCount="indefinite" path={pillar.path} keyPoints="1;0" keyTimes="0;1" calcMode="linear" />
              </circle>
            </g>
          );
        })}

        <g className="nw-hero-hub">
          {motion && (
            <>
              <circle className="nw-hero-ping" cx={HUB.x} cy={HUB.y} r={HUB.r} />
              <circle className="nw-hero-ping nw-hero-ping-late" cx={HUB.x} cy={HUB.y} r={HUB.r} />
            </>
          )}
          <circle className="nw-hero-hub-disc" cx={HUB.x} cy={HUB.y} r={HUB.r} />
          <WaveMark x={HUB.x - 22} y={HUB.y - 22} size={44} />
        </g>

        {HERO_PILLARS.map((pillar) => {
          const on = active === pillar.id;
          const { Icon } = pillar;
          return (
            <g
              key={pillar.id}
              className="nw-hero-node"
              data-pillar={pillar.id}
              data-active={on || undefined}
              onMouseEnter={() => hold(pillar.id)}
              onMouseLeave={release}
              onClick={() => navigate(pillar.href)}
            >
              {pillar.id === 'security' && (
                <circle className="nw-hero-scan" cx={pillar.x} cy={pillar.y} r={NODE_R + 10} />
              )}
              <circle className="nw-hero-node-disc" cx={pillar.x} cy={pillar.y} r={NODE_R} />
              <Icon x={pillar.x - 12} y={pillar.y - 12} width={24} height={24} strokeWidth={1.7} className="nw-hero-node-icon" />
              {pillar.id === 'it' && [0, 1, 2].map((index) => (
                <circle
                  key={index}
                  className="nw-hero-led"
                  cx={pillar.x + NODE_R + 10}
                  cy={pillar.y - 8 + index * 8}
                  r={2.4}
                  style={{ animationDelay: `${index * 0.35}s` }}
                />
              ))}
              {pillar.id === 'support' && (
                <g className="nw-hero-chat">
                  <rect x={pillar.x + 16} y={pillar.y - 52} width={40} height={20} rx={10} />
                  <path d={`M ${pillar.x + 24} ${pillar.y - 33} l -4 7 l 10 -5`} />
                  {[0, 1, 2].map((index) => (
                    <circle
                      key={index}
                      className="nw-hero-typing"
                      cx={pillar.x + 27 + index * 9}
                      cy={pillar.y - 42}
                      r={2.2}
                      style={{ animationDelay: `${index * 0.18}s` }}
                    />
                  ))}
                </g>
              )}
              {/* Below the security node's scan ring (NODE_R + 10), so no label crosses it. */}
              <text className="nw-hero-node-label" x={pillar.x} y={pillar.y + NODE_R + 26} textAnchor="middle">
                {pillar.label}
              </text>
            </g>
          );
        })}
      </svg>

      <p className="nw-hero-eyebrow">What we look after</p>
      <ul className="nw-hero-rows">
        {HERO_PILLARS.map((pillar) => {
          const { Icon } = pillar;
          return (
            <li key={pillar.id}>
              <Link
                to={pillar.href}
                className="nw-hero-row"
                data-pillar={pillar.id}
                data-active={active === pillar.id || undefined}
                onMouseEnter={() => hold(pillar.id)}
                onMouseLeave={release}
                onFocus={() => hold(pillar.id)}
                onBlur={release}
              >
                <span className="nw-hero-row-icon" aria-hidden="true">
                  <Icon size={18} strokeWidth={1.8} />
                </span>
                <span className="nw-hero-row-text">
                  <strong>{pillar.title}</strong>
                  <span>{pillar.detail}</span>
                </span>
                <ArrowUpRight className="nw-hero-row-arrow" size={16} aria-hidden="true" />
              </Link>
            </li>
          );
        })}
      </ul>
    </aside>
  );
}
