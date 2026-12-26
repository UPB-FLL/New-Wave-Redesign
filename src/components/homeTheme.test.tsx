import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { HOME_BANDS } from '../lib/homeTheme';
import AreasWeServe from './AreasWeServe';
import { bandGround, isDarkBand } from './brand/bandTone';
import Services from './Services';
import WhyUs from './WhyUs';

// Owner, 2026-12-26: "the bottom sections of the home page are just black text on
// white, and then above is gray bubbles. Update the colors and design with the
// new theme". The homepage's bands under the hero take the hero's dark grounds;
// the same components keep their white ground on /services and /why-us.

vi.mock('../lib/useContent', () => ({ useContent: vi.fn() }));
const { useContent } = await import('../lib/useContent');

beforeEach(() => {
  vi.mocked(useContent).mockReturnValue({});
  vi.stubGlobal('IntersectionObserver', class {
    observe() {}
    unobserve() {}
    disconnect() {}
  });
});

afterEach(() => {
  vi.unstubAllGlobals();
});

function hex(value: string): [number, number, number] {
  const n = value.replace('#', '');
  return [0, 2, 4].map((i) => parseInt(n.slice(i, i + 2), 16)) as [number, number, number];
}

function over(fg: [number, number, number], alpha: number, bg: [number, number, number]): [number, number, number] {
  return fg.map((c, i) => c * alpha + bg[i] * (1 - alpha)) as [number, number, number];
}

function luminance([r, g, b]: [number, number, number]): number {
  const channel = (c: number) => {
    const s = c / 255;
    return s <= 0.03928 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4;
  };
  return 0.2126 * channel(r) + 0.7152 * channel(g) + 0.0722 * channel(b);
}

function contrast(a: [number, number, number], b: [number, number, number]): number {
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (hi + 0.05) / (lo + 0.05);
}

const DEEP = hex('#09131D');
const NAVY = hex('#101E2D');

function section(id: string): HTMLElement {
  const el = document.getElementById(id);
  if (!el) throw new Error(`#${id} not rendered`);
  return el;
}

describe('the homepage bands in the dark theme', () => {
  it('alternates Current Navy and Deep Current between the hero and the footer', () => {
    expect(HOME_BANDS).toEqual({ services: 'navy', whyUs: 'deep', areas: 'navy' });
    for (const tone of Object.values(HOME_BANDS)) expect(isDarkBand(tone)).toBe(true);
  });

  it('puts each band on its dark ground, with light headings', () => {
    render(
      <MemoryRouter>
        <Services tone={HOME_BANDS.services} />
        <WhyUs tone={HOME_BANDS.whyUs} />
        <AreasWeServe tone={HOME_BANDS.areas} />
      </MemoryRouter>,
    );

    expect(section('services')).toHaveClass(bandGround('navy'));
    expect(section('services')).not.toHaveClass('bg-white');
    expect(section('why-us')).toHaveClass(bandGround('deep'));
    expect(section('areas-we-serve')).toHaveClass(bandGround('navy'));

    for (const heading of screen.getAllByRole('heading', { level: 2 })) {
      expect(heading).toHaveClass('text-[var(--nw-cloud-white)]');
    }
    // Why Us: framed panels in place of white cards, the footer's currents behind.
    expect(section('why-us').querySelectorAll('.nw-panel-dark').length).toBeGreaterThan(0);
    expect(section('why-us').querySelector('.nw-surface')).toBeNull();
    expect(section('why-us').querySelector('[data-role="current-field"]')).not.toBeNull();
    // Service areas: Signal Cyan links.
    const area = screen.getByRole('link', { name: /IT support in Fort Lauderdale/ });
    expect(area).toHaveClass('text-[var(--nw-signal-cyan)]');
  });

  it('keeps the white ground everywhere else (the default tone)', () => {
    render(
      <MemoryRouter>
        <Services variant="page" />
        <WhyUs variant="page" />
        <AreasWeServe currentPath="/services" />
      </MemoryRouter>,
    );

    expect(section('services')).toHaveClass('bg-white');
    expect(section('why-us')).toHaveClass(bandGround('white'));
    expect(section('areas-we-serve')).toHaveClass(bandGround('white'));
    expect(section('why-us').querySelector('.nw-panel-dark')).toBeNull();
    expect(section('why-us').querySelector('[data-role="current-field"]')).toBeNull();
    for (const heading of screen.getAllByRole('heading', { level: 2 })) {
      expect(heading).toHaveClass('text-[var(--nw-current-navy)]');
    }
  });

  // The built homepage carries the same grounds: prerenderBody.test.tsx (under Node, as the build runs).

  it('keeps every text colour on the dark grounds at 4.5:1 or more', () => {
    const cases: Array<[string, [number, number, number]]> = [
      ['Cloud White headings', hex('#F7FAFB')],
      ['Mist Gray text', hex('#E8EFF1')],
      ['Signal Cyan links', hex('#31C6CF')],
    ];
    for (const ground of [DEEP, NAVY]) {
      for (const [name, colour] of cases) expect(contrast(colour, ground), name).toBeGreaterThanOrEqual(4.5);
      // Why Us body copy: Mist Gray at 78%.
      expect(contrast(over(hex('#E8EFF1'), 0.78, ground), ground)).toBeGreaterThanOrEqual(4.5);
    }
  });
});
