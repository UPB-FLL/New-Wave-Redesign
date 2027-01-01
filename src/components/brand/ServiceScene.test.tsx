import { act, fireEvent, render } from '@testing-library/react';
import { BarChart3, Eye, Lock, Shield } from 'lucide-react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { CYCLE_MS } from '../hero/heroPillars';
import { ServiceScene } from './ServiceScene';

// Owner, 2027-01-01: "no moving images or true design engineering to draw the
// eyes". A service page's header carries one moving picture, in the homepage
// hero picture's manner, built from the page's own feature names.

const nodes = [
  { icon: Lock, label: 'Zero-Trust Architecture' },
  { icon: Eye, label: 'Threat Detection & Response' },
  { icon: BarChart3, label: 'Compliance & Governance' },
];

function stubReducedMotion(reduce: boolean) {
  vi.stubGlobal('matchMedia', (query: string) => ({
    matches: query.includes('prefers-reduced-motion') ? reduce : false,
    media: query,
    addEventListener: vi.fn(),
    removeEventListener: vi.fn(),
  }));
}

const activeLabel = (container: HTMLElement) => container.querySelector('.nw-service-parts li[data-active]')?.textContent;

describe('the service page picture', () => {
  beforeEach(() => {
    vi.useFakeTimers();
    stubReducedMotion(false);
  });

  afterEach(() => {
    vi.useRealTimers();
    vi.unstubAllGlobals();
  });

  it('names three parts of the service and is hidden from assistive technology', () => {
    const { container, getByTestId } = render(<ServiceScene icon={Shield} nodes={nodes} />);
    const scene = getByTestId('service-scene');

    expect(scene).toHaveAttribute('aria-hidden', 'true');
    expect([...container.querySelectorAll('.nw-service-parts li')].map((item) => item.textContent)).toEqual(nodes.map((node) => node.label));
    expect(container.querySelectorAll('.nw-service-node')).toHaveLength(3);
    expect(container.querySelectorAll('.nw-service-link')).toHaveLength(3);
    // Nothing in it takes focus or is a link: the page states the same names below, as headings.
    expect(scene.querySelectorAll('a, button, [tabindex]')).toHaveLength(0);
  });

  it('takes the first three of a longer list, and draws nothing with fewer than three', () => {
    const four = render(<ServiceScene icon={Shield} nodes={[...nodes, { icon: Shield, label: 'A fourth part' }]} />);
    expect(four.container.querySelectorAll('.nw-service-parts li')).toHaveLength(3);
    four.unmount();

    const two = render(<ServiceScene icon={Shield} nodes={nodes.slice(0, 2)} />);
    expect(two.container.innerHTML).toBe('');
  });

  it('holds still on the first render, then moves the light from part to part', () => {
    const { container, getByTestId } = render(<ServiceScene icon={Shield} nodes={nodes} />);
    const scene = getByTestId('service-scene');

    // After the effects: motion on, packets travelling, the first part lit.
    expect(scene).toHaveAttribute('data-motion', 'on');
    expect(container.querySelectorAll('animateMotion')).toHaveLength(6);
    expect(activeLabel(container)).toBe(nodes[0].label);

    act(() => { vi.advanceTimersByTime(CYCLE_MS); });
    expect(activeLabel(container)).toBe(nodes[1].label);
    act(() => { vi.advanceTimersByTime(CYCLE_MS * 2); });
    expect(activeLabel(container)).toBe(nodes[0].label);
  });

  it('holds the light on the part a reader points at', () => {
    const { container } = render(<ServiceScene icon={Shield} nodes={nodes} />);
    const rows = container.querySelectorAll('.nw-service-parts li');

    fireEvent.mouseEnter(rows[2]);
    expect(activeLabel(container)).toBe(nodes[2].label);
    act(() => { vi.advanceTimersByTime(CYCLE_MS * 3); });
    expect(activeLabel(container)).toBe(nodes[2].label);

    fireEvent.mouseLeave(rows[2]);
    act(() => { vi.advanceTimersByTime(CYCLE_MS); });
    expect(activeLabel(container)).toBe(nodes[0].label);
  });

  it('is a still picture for a reader who asks for reduced motion', () => {
    stubReducedMotion(true);
    const { container, getByTestId } = render(<ServiceScene icon={Shield} nodes={nodes} />);

    expect(getByTestId('service-scene')).toHaveAttribute('data-motion', 'off');
    expect(container.querySelectorAll('animateMotion, .nw-service-ping')).toHaveLength(0);
    act(() => { vi.advanceTimersByTime(CYCLE_MS * 3); });
    expect(activeLabel(container)).toBe(nodes[0].label);
  });
});
