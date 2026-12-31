import { ArrowRight, Phone } from 'lucide-react';
import { motion, useReducedMotion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { useContent } from '../lib/useContent';
import { FADE_UP, DURATION, EASE, revealInitial } from '../lib/animation';
import { HeroContours } from './hero/HeroContours';
import { HeroScene } from './hero/HeroScene';
import { useMotionAllowed } from './hero/useMotionAllowed';

type Stat = { value: string; label: string };

const defaultStats: Stat[] = [
  { value: '24/7', label: 'Service and monitoring' },
  { value: 'Local', label: 'South Florida team' },
  { value: 'Flat-rate', label: 'Per-device pricing' },
];

function MotionDiv({
  children,
  delay = 0,
  className,
}: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}) {
  const reduced = useReducedMotion();

  if (reduced) return <div className={className}>{children}</div>;

  return (
    <motion.div
      className={className}
      initial={revealInitial('hidden')}
      animate="visible"
      variants={{
        hidden: FADE_UP.hidden,
        visible: { ...FADE_UP.visible, transition: { duration: DURATION.base, ease: EASE.out, delay } },
      }}
    >
      {children}
    </motion.div>
  );
}

export default function Hero() {
  const content = useContent('hero');
  const navigate = useNavigate();
  const motionAllowed = useMotionAllowed();

  let stats: Stat[] = defaultStats;
  try {
    if (content.stats) stats = JSON.parse(content.stats);
  } catch {
    // Keep the approved default metrics when CMS content is malformed.
  }

  const secondaryAction = () => {
    if (content.cta_secondary) {
      const services = document.getElementById('services');
      if (services) services.scrollIntoView({ behavior: 'smooth' });
      else navigate('/services');
      return;
    }
    navigate('/support');
  };

  return (
    <section
      id="hero"
      className="relative flex min-h-[640px] items-center overflow-hidden pb-16 pt-28 sm:min-h-[82svh] sm:pb-20 sm:pt-32"
      style={{ background: 'var(--nw-deep-current)', zIndex: 20 }}
    >
      {/* The GroundSwell hero's ground, in New Wave IT's colours: contour lines that drift. */}
      <HeroContours motion={motionAllowed} />

      <div
        data-testid="hero-readability-veil"
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'linear-gradient(90deg, rgba(9,19,29,0.92) 0%, rgba(9,19,29,0.6) 46%, rgba(9,19,29,0.12) 100%)',
        }}
      />

      <div className="relative z-10 mx-auto grid w-full max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-[minmax(0,1.12fr)_minmax(0,0.88fr)] lg:gap-14 lg:px-8">
        {/* No label above the headline (owner, 2026-12-23: "remove the fort lauderdale fl from the top"):
            the CMS hero.badge is no longer shown. */}
        <div className="text-left">

          <MotionDiv delay={0.1}>
            <h1 className="nw-display mb-5 text-4xl leading-[1.05] text-[var(--nw-cloud-white)] sm:mb-6 sm:text-6xl lg:text-[clamp(3rem,4.4vw,4.25rem)]">
              {content.headline_part1 || 'Technology that keeps business moving.'}{' '}
              {content.headline_accent ? <span className="text-[var(--nw-signal-cyan)]">{content.headline_accent}</span> : null}
              {/* A second part that opens with punctuation (", make sure…") follows the accent without a space. */}
              {content.headline_part2 ? `${/^[,.;:!?]/.test(content.headline_part2) ? '' : ' '}${content.headline_part2}` : null}
              {content.headline_accent2 ? <span className="text-[var(--nw-tide-blue)]"> {content.headline_accent2}</span> : null}
            </h1>
          </MotionDiv>

          <MotionDiv delay={0.2}>
            <p className="mb-7 max-w-xl text-base leading-relaxed text-[var(--nw-mist-gray)] sm:mb-8 lg:text-lg">
              {content.subheadline || 'Managed IT, cybersecurity, cloud, and support built around the way your business actually works.'}
            </p>
          </MotionDiv>

          <MotionDiv delay={0.3}>
            <div className="mb-8 flex flex-col gap-3 sm:mb-10 sm:flex-row">
              <button type="button" onClick={() => navigate('/contact')} className="btn-primary">
                {content.cta_primary || 'Request an assessment'}
                <ArrowRight size={16} aria-hidden="true" />
              </button>
              {/* With a phone in the CMS the second button calls it (its label reads "Call Us Now"). */}
              {content.phone ? (
                <a href={`tel:${content.phone.replace(/[^\d+]/g, '')}`} className="btn-ghost-dark">
                  <Phone size={16} aria-hidden="true" />
                  {content.cta_secondary || 'Call us'}
                </a>
              ) : (
                <button type="button" onClick={secondaryAction} className="btn-ghost-dark">
                  {content.cta_secondary || 'Get support'}
                </button>
              )}
            </div>
          </MotionDiv>

          <MotionDiv delay={0.4}>
            {/* Centred on phones (owner, 2026-12-26), so the stat that wraps sits under the
                others' middle; left-aligned with the copy from sm up. */}
            <div
              data-testid="hero-stats"
              className="flex flex-wrap justify-center gap-x-10 gap-y-6 border-t pt-7 sm:justify-start sm:gap-x-14 sm:pt-8"
              style={{ borderColor: 'var(--nw-slate)' }}
            >
              {stats.map((stat) => (
                <div key={stat.label} className="text-center sm:text-left">
                  <div className="nw-display text-3xl text-[var(--nw-signal-cyan)] sm:text-4xl">{stat.value}</div>
                  <div className="mt-1 text-xs font-medium text-[var(--nw-mist-gray)] sm:text-sm">{stat.label}</div>
                </div>
              ))}
            </div>
          </MotionDiv>
        </div>

        <MotionDiv delay={0.25}>
          <HeroScene />
        </MotionDiv>
      </div>
    </section>
  );
}
