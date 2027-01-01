import { render, screen, waitFor } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { describe, expect, it, vi } from 'vitest';
import type { BlogPost } from '../../types/blog';
import BlogPage from './BlogPage';

vi.mock('../lib/useContent', () => ({ useContent: () => ({}) }));
vi.mock('../components/Navbar', () => ({ default: () => null }));
vi.mock('../components/Footer', () => ({ default: () => null }));
vi.mock('../lib/blog', () => ({ fetchBlogPosts: vi.fn() }));
const { fetchBlogPosts } = await import('../lib/blog');

const post = {
  id: '1',
  slug: 'managed-backup-south-florida',
  title: 'Managed backup for South Florida offices',
  excerpt: 'What a managed backup covers.',
  category: 'Managed IT',
  published_at: '2026-12-01T00:00:00Z',
} as unknown as BlogPost;

// Owner, 2027-01-01 ("Option A"): no arrow follows link text; a text link is underlined.
describe('BlogPage', () => {
  it('links each post with an underlined "Read guide", and no arrow', async () => {
    vi.mocked(fetchBlogPosts).mockResolvedValue({ posts: [post], total: 1 } as Awaited<ReturnType<typeof fetchBlogPosts>>);
    const { container } = render(
      <MemoryRouter>
        <BlogPage />
      </MemoryRouter>,
    );

    const link = await waitFor(() => screen.getByRole('link', { name: 'Read guide' }));
    expect(link).toHaveAttribute('href', '/blog/managed-backup-south-florida');
    expect(link).toHaveClass('nw-link', 'text-[var(--nw-tide-blue)]');
    expect(container.querySelector('a svg[class*="lucide-arrow"], button svg[class*="lucide-arrow"]')).toBeNull();
  });
});
