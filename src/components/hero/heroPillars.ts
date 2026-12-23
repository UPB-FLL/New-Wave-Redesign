import { Headset, Server, ShieldCheck, type LucideIcon } from 'lucide-react';

export type HeroPillarId = 'security' | 'it' | 'support';

export type HeroPillar = {
  id: HeroPillarId;
  /** The node's label in the drawing. */
  label: string;
  /** The row's title and line: the site's own service copy, no figures. */
  title: string;
  detail: string;
  href: string;
  Icon: LucideIcon;
  /** The node's centre and the current from the hub to it, in the drawing's units. */
  x: number;
  y: number;
  path: string;
};

export const HERO_PILLARS: readonly HeroPillar[] = [
  {
    id: 'security',
    label: 'Security',
    title: 'Cybersecurity',
    detail: 'Firewall and endpoint protection, with managed EDR and a 24/7 SOC as an option.',
    href: '/service-category/cybersecurity',
    Icon: ShieldCheck,
    x: 92,
    y: 192,
    path: 'M240 108 C 240 150 92 132 92 162',
  },
  {
    id: 'it',
    label: 'IT',
    title: 'Managed IT',
    detail: 'Proactive monitoring, patch management and an IT roadmap.',
    href: '/service-category/managed-it-services',
    Icon: Server,
    x: 240,
    y: 206,
    path: 'M240 108 C 240 140 240 150 240 176',
  },
  {
    id: 'support',
    label: 'Support',
    title: 'Live IT support',
    detail: 'Help desk access, with remote and on-site support.',
    href: '/service-category/live-it-support',
    Icon: Headset,
    x: 388,
    y: 192,
    path: 'M240 108 C 240 150 388 132 388 162',
  },
];

/** How long each part stays lit when nobody is pointing at one. */
export const CYCLE_MS = 3600;
