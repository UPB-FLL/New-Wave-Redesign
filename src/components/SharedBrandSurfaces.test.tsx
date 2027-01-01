import { fireEvent, render, screen, within } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import Navbar from './Navbar';
import Footer from './Footer';
import FloatingNav from './FloatingNav';
import SupportEmailCard from './support/SupportEmailCard';
import SupportChatCard from './support/SupportChatCard';

vi.mock('../lib/useContent', () => ({ useContent: vi.fn() }));

const { useContent } = await import('../lib/useContent');

beforeEach(() => {
  vi.mocked(useContent).mockReturnValue({});
});

describe('shared New Wave IT surfaces', () => {
  it('preserves primary, support, and legal routes in the site chrome', () => {
    render(
      <MemoryRouter>
        <Navbar />
        <Footer />
      </MemoryRouter>,
    );

    expect(screen.getAllByRole('link', { name: 'Support' }).some((link) => link.getAttribute('href') === '/support')).toBe(true);
    expect(screen.queryByRole('link', { name: 'Blog' })).not.toBeInTheDocument();
    expect(screen.queryAllByRole('link').filter((link) => link.getAttribute('href') === '/blog')).toHaveLength(0);

    [
      { name: 'Privacy Policy', href: '/privacy-policy' },
      { name: 'Terms and Conditions', href: '/terms-and-conditions' },
      { name: 'Cookie Policy', href: '/cookie-policy' },
    ].forEach(({ name, href }) => {
      expect(screen.getByRole('link', { name })).toHaveAttribute('href', href);
    });
  });

  it('keeps the support intake fields explicitly labeled', () => {
    render(
      <>
        <SupportEmailCard />
        <SupportChatCard />
      </>,
    );

    expect(screen.getByLabelText('Full name')).toBeRequired();
    expect(screen.getByLabelText('Email')).toBeRequired();
    expect(screen.getByLabelText('Subject')).toBeRequired();
    expect(screen.getByLabelText('What is happening?')).toBeRequired();
    expect(screen.getByLabelText(/Your name/)).toBeRequired();
    expect(screen.getByLabelText('Phone (optional)')).toBeInTheDocument();
  });

  // 2026-12-31: from 1024px to about 1390px the buttons sat on top of the copy's
  // left edge (the page's column starts at 32px there). They show from 1440px,
  // where the gutter beside the 1280px column is free.
  it('shows the supplemental floating menu only where it has a free gutter, never over the copy', () => {
    render(
      <MemoryRouter>
        <FloatingNav />
      </MemoryRouter>,
    );

    const wrapper = screen.getByRole('button', { name: 'Open navigation menu' }).parentElement;
    expect(wrapper).toHaveClass('hidden', 'min-[1440px]:flex');
    // Its buttons are named; their icons are decoration.
    for (const icon of wrapper?.querySelectorAll('svg') ?? []) expect(icon.getAttribute('aria-hidden')).toBe('true');
    expect(wrapper?.className).not.toMatch(/(^|\s)(sm|md|lg|xl):flex(\s|$)/);
  });

  it('opens a short, unscrolled floating menu with only the essential destinations', () => {
    render(
      <MemoryRouter initialEntries={['/pricing']}>
        <FloatingNav />
      </MemoryRouter>,
    );

    fireEvent.click(screen.getByRole('button', { name: 'Open navigation menu' }));

    const menu = screen.getByRole('navigation', { name: 'Quick navigation' });
    expect(menu.className).not.toMatch(/overflow|max-h/);
    expect(within(menu).getAllByRole('button').map((button) => button.textContent)).toEqual([
      'Home',
      'Services',
      'Pricing',
      'About',
      'Support',
      'Contact',
    ]);
    expect(within(menu).getByRole('button', { name: 'Pricing' })).toHaveAttribute('aria-current', 'page');
    expect(within(menu).queryByText('Industry solutions')).not.toBeInTheDocument();
    expect(within(menu).queryByText('Blog')).not.toBeInTheDocument();
  });
});
