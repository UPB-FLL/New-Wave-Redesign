import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { describe, expect, it } from 'vitest';
import Navbar from './Navbar';

// Design audit, 2026-12-31: a keyboard reader had no way past the menu, the
// phone menu button was a 40px target, and the dropdown's arrow was read out.
function renderNavbar() {
  return render(
    <MemoryRouter>
      <Navbar />
    </MemoryRouter>,
  );
}

describe('Navbar', () => {
  it('opens with a skip link, the first thing a keyboard reaches, that lands on the page', () => {
    const { container } = renderNavbar();
    const first = container.querySelector('a, button');
    const skip = screen.getByRole('link', { name: 'Skip to main content' });

    expect(first).toBe(skip);
    expect(skip.getAttribute('href')).toBe('#main-content');
    // Out of sight until it is focused.
    expect(skip).toHaveClass('sr-only', 'focus:not-sr-only');

    const target = container.querySelector('#main-content');
    expect(target).not.toBeNull();
    expect(target?.getAttribute('tabindex')).toBe('-1');
    // The target follows the menu, so the next Tab goes into the page.
    const nav = container.querySelector('nav');
    expect(nav && target && nav.compareDocumentPosition(target) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
  });

  it('gives the phone menu button a 44px target', () => {
    renderNavbar();
    // 24px icon + 10px of padding on each side.
    expect(screen.getByRole('button', { name: 'Open menu' })).toHaveClass('p-2.5');
  });

  it('marks every icon as decoration: the buttons and links carry the names', () => {
    const { container } = renderNavbar();
    const icons = [...container.querySelectorAll('svg.lucide')];

    expect(container.querySelector('svg.lucide-chevron-down')).not.toBeNull();
    expect(container.querySelector('svg.lucide-menu')).not.toBeNull();
    for (const icon of icons) expect(icon.getAttribute('aria-hidden'), icon.getAttribute('class') ?? '').toBe('true');
  });
});
