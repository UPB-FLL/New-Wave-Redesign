// Every prerendered New Wave IT page must describe itself in raw HTML, before
// any JavaScript runs, with exactly the values the app sets after hydration.

import { readFileSync } from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import { BREADCRUMBS_ELEMENT_ID, headEntries, PAGE_JSONLD_ELEMENT_ID, resolvePageMeta, SITE_URL } from '../../lib/pageMeta';
import { pageJsonLdScript, renderRouteHtml } from '../../lib/prerenderHead';
import { HOME_PAGE_JSON_LD, HOME_PAGE_META, IT_PAGE_META, prerenderedItRoutes } from '../../lib/routeMeta';
import { SERVICE_GUIDE_SUMMARIES } from '../../lib/serviceGuides';

const shell = readFileSync(path.resolve(__dirname, '../../../index.html'), 'utf8');
const routes = prerenderedItRoutes();

function head(html: string) {
  const doc = new DOMParser().parseFromString(html, 'text/html');
  const all = (selector: string) => [...doc.head.querySelectorAll(selector)];
  const content = (selector: string) => all(selector).map((el) => el.getAttribute('content'));
  return {
    titles: all('title').map((el) => el.textContent),
    canonicals: all('link[rel="canonical"]').map((el) => el.getAttribute('href')),
    descriptions: content('meta[name="description"]'),
    ogUrls: content('meta[property="og:url"]'),
    ogTitles: content('meta[property="og:title"]'),
    ogDescriptions: content('meta[property="og:description"]'),
    twitterTitles: content('meta[name="twitter:title"]'),
    siteNames: content('meta[property="og:site_name"]'),
    jsonLd: all('script[type="application/ld+json"]').map((el) => el.textContent ?? ''),
    breadcrumbs: all(`script#${BREADCRUMBS_ELEMENT_ID}`).map((el) => JSON.parse(el.textContent ?? '{}')),
    icon: doc.head.querySelector('link[rel="icon"][type="image/svg+xml"]')?.getAttribute('href'),
  };
}

describe('prerendered New Wave IT routes', () => {
  it('covers every static route and every service guide, but never the homepage', () => {
    const paths = routes.map((route) => route.path);
    expect(new Set(paths).size).toBe(paths.length);
    expect(paths).not.toContain('/');
    Object.keys(IT_PAGE_META).forEach((p) => expect(paths).toContain(p));
    Object.keys(SERVICE_GUIDE_SUMMARIES).forEach((slug) => expect(paths).toContain(`/l/${slug}`));
    // 31 static pages + 11 legal pages + 6 service guides.
    expect(paths).toHaveLength(48);
  });

  it.each(routes.map((route) => [route.path, route] as const))('%s describes itself in raw HTML', (routePath, route) => {
    const expected = resolvePageMeta(route.meta, routePath);
    const h = head(renderRouteHtml(shell, routePath, route.meta));
    const url = `${SITE_URL}${routePath}`;

    expect(h.canonicals).toEqual([url]);
    expect(h.ogUrls).toEqual([url]);
    expect(expected.canonical).toBe(url);
    expect(h.titles).toEqual([expected.title]);
    expect(h.ogTitles).toEqual([expected.title]);
    expect(h.twitterTitles).toEqual([expected.title]);
    expect(h.descriptions).toEqual([expected.description]);
    expect(h.ogDescriptions).toEqual([expected.description]);
    expect(h.siteNames).toEqual(['New Wave IT']);

    // Still a New Wave IT page: parent entity data and icons are untouched,
    // plus the page's own breadcrumb trail from Home.
    expect(h.jsonLd).toHaveLength(2);
    expect(h.jsonLd[0]).toContain('"LocalBusiness"');
    expect(h.breadcrumbs).toHaveLength(1);
    const trail = h.breadcrumbs[0].itemListElement as { name: string; item: string; position: number }[];
    expect(trail[0]).toMatchObject({ position: 1, name: 'New Wave IT', item: `${SITE_URL}/` });
    expect(trail.slice(1).map((c) => c.name)).toEqual(route.meta.breadcrumbs?.map((c) => c.name));
    expect(trail[trail.length - 1].item).toBe(url);
    expect(h.icon).toBe('/favicon.svg');
    // And none of the homepage's identity survives.
    expect(h.titles[0]).not.toBe(HOME_PAGE_META.title);
  });

  it('gives every page a title and description that fit in search results', () => {
    routes.forEach((route) => {
      const meta = resolvePageMeta(route.meta, route.path);
      // Title before the " | New Wave IT" suffix: what must survive truncation.
      expect(route.meta.title.length, route.path).toBeLessThanOrEqual(60);
      expect(meta.description.length, route.path).toBeLessThanOrEqual(160);
    });
  });

  // Owner, 2026-12-23: Fort Lauderdale out of the homepage title; brand first, so it is not the
  // South Florida page's title ("Managed IT Services & IT Support in South Florida | New Wave IT").
  // Owner, 2026-12-31: /why-us's search description says South Florida, like its checklist.
  it('describes /why-us with a South Florida team, not a Fort Lauderdale one', () => {
    const description = IT_PAGE_META['/why-us'].description ?? '';
    expect(description).toContain('local South Florida team');
    expect(description).not.toMatch(/Fort Lauderdale/i);
  });

  // Owner, 2026-12-31: the /why-us title says South Florida too, and stays its own.
  it('titles /why-us in South Florida, a title no other page has', () => {
    const title = resolvePageMeta(IT_PAGE_META['/why-us'], '/why-us').title;
    expect(title).toBe('Why Choose New Wave IT — Trusted MSP in South Florida');
    expect(title).not.toMatch(/Fort Lauderdale/i);
    for (const route of prerenderedItRoutes()) {
      if (route.path !== '/why-us') expect(resolvePageMeta(route.meta, route.path).title, route.path).not.toBe(title);
    }
  });

  it('gives the homepage a title of its own: no city, at most 60 characters, shared with no other page', () => {
    const home = resolvePageMeta(HOME_PAGE_META, '/').title;
    expect(home).not.toMatch(/Fort Lauderdale/i);
    expect(home.length).toBeLessThanOrEqual(60);
    for (const route of prerenderedItRoutes()) {
      expect(resolvePageMeta(route.meta, route.path).title, route.path).not.toBe(home);
    }
  });

  it('serves the homepage a shell whose head already equals what the homepage sets at runtime', () => {
    const doc = new DOMParser().parseFromString(shell, 'text/html');
    const meta = resolvePageMeta(HOME_PAGE_META, '/');
    expect(doc.title).toBe(meta.title);
    headEntries(meta).forEach((entry) => {
      if (entry.kind === 'canonical') {
        expect(doc.head.querySelector('link[rel="canonical"]')?.getAttribute('href')).toBe(entry.href);
      } else {
        expect(doc.head.querySelector(`meta[${entry.attr}="${entry.key}"]`)?.getAttribute('content'), entry.key).toBe(entry.value);
      }
    });
  });

  it('declares the WebSite, Organization, and LocalBusiness nodes every page links to', () => {
    const doc = new DOMParser().parseFromString(shell, 'text/html');
    const graph = JSON.parse(doc.head.querySelector('script[type="application/ld+json"]')?.textContent ?? '[]') as Record<string, unknown>[];
    const ids = graph.map((node) => node['@id']);
    expect(ids).toEqual([`${SITE_URL}/#business`, `${SITE_URL}/#organization`, `${SITE_URL}/#website`]);
    expect(graph[0].parentOrganization).toEqual({ '@id': `${SITE_URL}/#organization` });
    expect(graph[2].publisher).toEqual({ '@id': `${SITE_URL}/#organization` });
  });

  it('never writes over the shell itself (the homepage)', () => {
    // vite.config.ts writes each route to dist/<path>/index.html; none may resolve to dist/index.html.
    routes.forEach((route) => expect(path.join(route.path.replace(/^\//, ''), 'index.html'), route.path).not.toBe('index.html'));
    expect(head(shell).canonicals).toEqual([`${SITE_URL}/`]);
  });
});

describe('prerendered page bodies', () => {
  const meta = IT_PAGE_META['/about'];

  it('keeps the root element empty when no body is supplied', () => {
    const doc = new DOMParser().parseFromString(renderRouteHtml(shell, '/about', meta), 'text/html');
    expect(doc.getElementById('root')?.innerHTML).toBe('');
  });

  it('puts a rendered body inside the root element, leaving the head as before', () => {
    const body = '<main><h1>About New Wave IT</h1><p>Copy.</p></main>';
    const html = renderRouteHtml(shell, '/about', meta, { bodyHtml: body });
    const doc = new DOMParser().parseFromString(html, 'text/html');
    expect(doc.getElementById('root')?.innerHTML).toBe(body);
    expect(head(html)).toEqual(head(renderRouteHtml(shell, '/about', meta)));
  });

  it('refuses a body without the page H1', () => {
    expect(() => renderRouteHtml(shell, '/about', meta, { bodyHtml: '<p>only a paragraph</p>' })).toThrow(/H1/);
    expect(() => renderRouteHtml(shell, '/about', meta, { bodyHtml: '  ' })).toThrow(/H1/);
  });

  it('sends the SPA fallback routes to the empty shell beside the prerendered homepage, and keeps that file out of robots', () => {
    const config = JSON.parse(readFileSync(path.resolve(__dirname, '../../../vercel.json'), 'utf8')) as {
      rewrites: { source: string; destination: string }[];
      functions: Record<string, { includeFiles?: string }>;
    };
    expect(config.rewrites.find((r) => r.source === '/(.*)')?.destination).toBe('/_shell.html');
    expect(config.rewrites.some((r) => r.source === '/')).toBe(false);
    expect(config.functions['api/blog-page.ts']?.includeFiles).toBe('dist/_shell.html');
    expect(readFileSync(path.resolve(__dirname, '../../../public/robots.txt'), 'utf8')).toContain('Disallow: /_shell.html');
  });
});

// A page's own JSON-LD (what it passes to usePageMeta) goes into the raw HTML
// as the #page-jsonld block usePageMeta takes over, as blog posts already do.
describe('prerendered page JSON-LD', () => {
  const routePath = '/it-support-fort-lauderdale';
  const meta = IT_PAGE_META[routePath];
  const service = { '@context': 'https://schema.org', '@type': 'Service', name: 'IT Support', url: `${SITE_URL}${routePath}` };
  const faq = { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: [{ '@type': 'Question', name: 'Do you visit our office?' }] };
  const pageBlocks = (html: string) => {
    const doc = new DOMParser().parseFromString(html, 'text/html');
    return [...doc.querySelectorAll(`script#${PAGE_JSONLD_ELEMENT_ID}`)];
  };

  it('writes one #page-jsonld block holding exactly the nodes it was given, after the shell graph and the breadcrumbs', () => {
    const html = renderRouteHtml(shell, routePath, meta, { jsonLd: [service, faq] });
    const blocks = pageBlocks(html);
    expect(blocks).toHaveLength(1);
    expect(blocks[0].getAttribute('type')).toBe('application/ld+json');
    expect(blocks[0].parentElement?.tagName).toBe('HEAD');
    expect(JSON.parse(blocks[0].textContent ?? 'null')).toEqual([service, faq]);

    const h = head(html);
    expect(h.jsonLd).toHaveLength(3);
    expect(h.jsonLd[0]).toContain('"LocalBusiness"');
    expect(JSON.parse(h.jsonLd[1])['@type']).toBe('BreadcrumbList');
    expect(JSON.parse(h.jsonLd[2])).toEqual([service, faq]);
    // Nothing else in the head moves.
    expect({ ...h, jsonLd: h.jsonLd.slice(0, 2) }).toEqual(head(renderRouteHtml(shell, routePath, meta)));
  });

  it('writes a single node as a one-item array, as usePageMeta does at runtime', () => {
    const [block] = pageBlocks(renderRouteHtml(shell, routePath, meta, { jsonLd: service }));
    expect(JSON.parse(block.textContent ?? 'null')).toEqual([service]);
  });

  it('serialises the block as usePageMeta does (JSON.stringify of the array), last in the head', () => {
    const html = renderRouteHtml(shell, routePath, meta, { jsonLd: [service, faq] });
    const block = `<script type="application/ld+json" id="page-jsonld">${JSON.stringify([service, faq])}</script>`;
    expect(pageJsonLdScript([service, faq])).toBe(block);
    expect(html).toContain(`  ${block}\n  </head>`);
  });

  it('keeps a "</script>" inside a string from closing the block', () => {
    const hostile = { ...service, name: 'IT </script><script>alert(1)</script> support', description: '<!-- <b>bold</b> & "quoted"' };
    const html = renderRouteHtml(shell, routePath, meta, { jsonLd: hostile });
    expect(html).not.toContain('<script>alert(1)</script>');
    expect(html).toContain('IT \\u003c/script>\\u003cscript>alert(1)\\u003c/script> support');

    // The parser sees the shell's scripts plus the breadcrumb and page blocks, and no injected one.
    const doc = new DOMParser().parseFromString(html, 'text/html');
    const shellScripts = new DOMParser().parseFromString(shell, 'text/html').querySelectorAll('script').length;
    expect(doc.querySelectorAll('script')).toHaveLength(shellScripts + 2);
    expect(doc.head.querySelectorAll('script[type="application/ld+json"]')).toHaveLength(3);
    // The reader still gets the text the page passed.
    expect(JSON.parse(pageBlocks(html)[0].textContent ?? 'null')).toEqual([hostile]);
  });

  it('leaves the page as it was when there is no JSON-LD to write', () => {
    const plain = renderRouteHtml(shell, routePath, meta);
    expect(plain).not.toContain(PAGE_JSONLD_ELEMENT_ID);
    expect(renderRouteHtml(shell, routePath, meta, {})).toBe(plain);
    expect(renderRouteHtml(shell, routePath, meta, { jsonLd: undefined })).toBe(plain);
    expect(renderRouteHtml(shell, routePath, meta, { jsonLd: null })).toBe(plain);
    expect(renderRouteHtml(shell, routePath, meta, { jsonLd: [] })).toBe(plain);
  });

  it('writes the JSON-LD and the body together, each in its place', () => {
    const body = '<main><h1>IT support</h1><p>Copy.</p></main>';
    const html = renderRouteHtml(shell, routePath, meta, { bodyHtml: body, jsonLd: [service] });
    const doc = new DOMParser().parseFromString(html, 'text/html');
    expect(doc.getElementById('root')?.innerHTML).toBe(body);
    expect(doc.body.querySelector('script[type="application/ld+json"]')).toBeNull();
    expect(JSON.parse(pageBlocks(html)[0].textContent ?? 'null')).toEqual([service]);
  });

  it('gives the homepage its page node too, beside the shell graph', () => {
    const html = renderRouteHtml(shell, '/', HOME_PAGE_META, { jsonLd: [HOME_PAGE_JSON_LD] });
    const h = head(html);
    // No breadcrumb trail on the homepage: the shell graph, then the page.
    expect(h.jsonLd).toHaveLength(2);
    expect(JSON.parse(h.jsonLd[1])).toEqual([HOME_PAGE_JSON_LD]);
    expect(HOME_PAGE_JSON_LD).toMatchObject({ '@type': 'WebPage', url: `${SITE_URL}/`, name: HOME_PAGE_META.title });
  });
});

describe('prerender tag scanner', () => {
  const meta = IT_PAGE_META['/pricing'];
  const withGt = (tag: string) => shell.replace(/<meta name="twitter:title"[^>]*>/, tag);

  it.each([
    ['name first', '<meta name="twitter:title" content="Downtime -> uptime" />'],
    ['content first', '<meta content="Response < 1h > SLA" name="twitter:title" />'],
  ])('treats a ">" inside a quoted attribute as part of the tag (%s)', (_order, tag) => {
    const shellWithGt = withGt(tag);
    expect(shellWithGt).toContain(tag);
    const doc = new DOMParser().parseFromString(renderRouteHtml(shellWithGt, '/pricing', meta), 'text/html');
    const title = resolvePageMeta(meta, '/pricing').title;
    expect([...doc.head.querySelectorAll('meta[name="twitter:title"]')].map((el) => el.getAttribute('content'))).toEqual([title]);
    expect(doc.head.querySelectorAll('link[rel="canonical"]')).toHaveLength(1);
    expect(doc.body.querySelector('link[rel="canonical"], meta')).toBeNull();
  });
});
