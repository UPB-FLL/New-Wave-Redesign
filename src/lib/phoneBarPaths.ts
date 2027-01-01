/**
 * The New Wave IT pages that sell something, where a phone reader should
 * never be far from Call and the page's next step. Not the contact and
 * support pages (their forms are the page), the status page, the blog, the
 * policies and legal documents, or anything of the division, Groundswell or
 * the admin.
 */
const PAGES = new Set(['/', '/services', '/why-us', '/about', '/pricing', '/cybersecurity']);
const PREFIXES = ['/service-category/', '/l/', '/it-support-', '/managed-it-services-', '/service/', '/threat/'];

export function showsPhoneBar(pathname: string): boolean {
  const path = pathname.length > 1 ? pathname.replace(/\/+$/, '') : pathname;
  return PAGES.has(path) || PREFIXES.some((prefix) => path.startsWith(prefix));
}
