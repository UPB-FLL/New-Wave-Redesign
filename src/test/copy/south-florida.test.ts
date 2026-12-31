// Owner, 2026-12-31: "Enforce that site wide". The site describes New Wave IT
// as a South Florida company, not a Fort Lauderdale one. Fort Lauderdale is
// named only where it is a fact or a place a reader is sent:
//   - the office's address, and where the office is ("from its office in
//     Fort Lauderdale"), which every local page states (CLAUDE.md);
//   - the two Fort Lauderdale city pages, which exist to rank for Fort
//     Lauderdale searches, and links to them (owner's choice: keep them);
//   - Fort Lauderdale as one city in a list of cities served;
//   - other businesses' locations in the Social Engineering section.
// New blog posts are written for South Florida (blog-quality.test.ts); the
// published ones are left as they are (owner's choice). The CMS rows that
// named Fort Lauderdale are rewritten by migration 20261231130000.

import { readdirSync, readFileSync, statSync } from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import { DEFAULT_KEYWORDS, resolvePageMeta } from '../../lib/pageMeta';
import { HOME_PAGE_META, prerenderedItRoutes } from '../../lib/routeMeta';

const ROOT = path.resolve(__dirname, '../../..');
const rel = (file: string) => path.relative(ROOT, file).split(path.sep).join('/');

const CITY_PAGES = ['/it-support-fort-lauderdale', '/managed-it-services-fort-lauderdale'];
const CITY_PAGE_FILES = ['src/pages/ITSupportFortLauderdalePage.tsx', 'src/pages/ManagedITFortLauderdalePage.tsx'];

/** Not site copy, or checked another way. */
const NOT_SCANNED = [
  'src/lib/routeMeta.ts', // page heads: checked route by route below
  'src/admin/', // staff screens
  'api/_lib/groundswell/', // the engine's own code
  'src/divisions/socialEngineering/content/customers.ts', // other businesses' locations
  'src/divisions/socialEngineering/content/groundswell.ts', // a client's location, in the worked example
];

const OFFICE = /office (?:in|at)\b[^.]*Fort Lauderdale|Fort Lauderdale(?:['’]s)? office|from (?:its |New Wave IT['’]s )?Fort Lauderdale|geo\.placename/i;

/** What a line naming Fort Lauderdale may be. */
const ALLOWED: Array<[string, RegExp]> = [
  ['the office address', /710 NW 5th Ave|FL 33311|addressLocality|OFFICE_ADDRESS|FOOTER_ADDRESS/],
  ['where the office is', OFFICE],
  [
    'a link to a Fort Lauderdale city page',
    /\/it-support-fort-lauderdale|\/managed-it-services-fort-lauderdale|['"](?:IT support|[Mm]anaged IT services) in Fort Lauderdale['"]|['"]Fort Lauderdale (?:IT Support|Managed IT)['"]/,
  ],
  ['one city in a list', /Fort Lauderdale['"]?, ['"]?(?:Miami|Hollywood)|including Fort Lauderdale|such as Fort Lauderdale|"@type": "City", "name": "Fort Lauderdale"/],
  ['a code comment', /^\s*(?:\/\/|\*|\/\*)/],
];

/** Sentences about the office the patterns do not catch, each read and kept. */
const KEPT = [
  // ManagedITMiamiPage: routine work reaches Miami from the office as it reaches the office's own city.
  'reaches a computer in Miami the same way as one in Fort Lauderdale',
];

const files = (dir: string): string[] =>
  readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) return files(full);
    return /\.(tsx?|html|txt|xml)$/.test(entry.name) && !/\.test\.tsx?$/.test(entry.name) ? [full] : [];
  });

const sources = [
  ...files(path.join(ROOT, 'src')),
  ...files(path.join(ROOT, 'api')),
  ...files(path.join(ROOT, 'public')),
  path.join(ROOT, 'index.html'),
].filter((file) => {
  const name = rel(file);
  if (name.startsWith('src/test/') || name.includes('/fixtures/')) return false;
  if (CITY_PAGE_FILES.includes(name)) return false;
  return !NOT_SCANNED.some((skip) => name === skip || name.startsWith(skip));
});

/** Every line that names Fort Lauderdale without being one of the allowed kinds. */
function positioningLines(): string[] {
  const found: string[] = [];
  for (const file of sources) {
    if (!statSync(file).isFile()) continue;
    readFileSync(file, 'utf8')
      .split('\n')
      .forEach((line, index) => {
        if (!line.includes('Fort Lauderdale')) return;
        if (ALLOWED.some(([, rule]) => rule.test(line))) return;
        if (KEPT.some((sentence) => line.includes(sentence))) return;
        found.push(`${rel(file)}:${index + 1}: ${line.trim().slice(0, 160)}`);
      });
  }
  return found;
}

describe('South Florida, site wide', () => {
  it('scans the site: its pages, components, shell and the blog generator', () => {
    const names = sources.map(rel);
    expect(names.length).toBeGreaterThan(150);
    for (const expected of ['index.html', 'src/components/Footer.tsx', 'src/components/About.tsx', 'api/blog/generate-post.ts', 'api/_lib/blogQuality.ts']) {
      expect(names).toContain(expected);
    }
  });

  it('never describes New Wave IT as a Fort Lauderdale company: Fort Lauderdale is only the office, a city page, or a city in a list', () => {
    expect(positioningLines()).toEqual([]);
  });

  it('keeps Fort Lauderdale out of every page head but the two Fort Lauderdale pages', () => {
    const routes = prerenderedItRoutes();
    expect(routes.map((route) => route.path)).toEqual(expect.arrayContaining(CITY_PAGES));
    for (const { path: route, meta } of [...routes, { path: '/', meta: HOME_PAGE_META }]) {
      if (CITY_PAGES.includes(route)) continue;
      expect(resolvePageMeta(meta, route).title, route).not.toMatch(/Fort Lauderdale/);
      expect(meta.keywords ?? '', route).not.toMatch(/Fort Lauderdale/);
      // A description may say where the office is (the Miami and South Florida pages do).
      const description = meta.description ?? '';
      if (description.includes('Fort Lauderdale')) expect(description, route).toMatch(OFFICE);
    }
    expect(DEFAULT_KEYWORDS).not.toMatch(/Fort Lauderdale/);
  });

  it('keeps it out of the shell\'s title, descriptions and keywords', () => {
    const shell = readFileSync(path.join(ROOT, 'index.html'), 'utf8');
    const head = [
      ...shell.matchAll(/<title>([^<]*)<\/title>/g),
      ...shell.matchAll(/<meta (?:name|property)="(?:description|keywords|og:title|og:description|twitter:title|twitter:description)" content="([^"]*)"/g),
    ].map((match) => match[1]);
    expect(head.length).toBe(7);
    for (const value of head) expect(value).not.toMatch(/Fort Lauderdale/);
  });

  it('rewrites the CMS rows that named it, each guarded on the value it replaces', () => {
    const migration = readFileSync(path.join(ROOT, 'supabase/migrations/20261231130000_site_wide_south_florida.sql'), 'utf8');
    const updates = [...migration.matchAll(/set value = E'((?:[^'\\]|\\.)*)'[\s\S]*?where section = '(\w+)' and key = '(\w+)'\s+and md5\(value\) = '([0-9a-f]{32})'/g)];
    expect(updates.map((update) => `${update[2]}.${update[3]}`)).toEqual(['about.headline', 'about.years_label', 'footer.tagline']);
    for (const [, value] of updates) {
      expect(value).toMatch(/South Florida/);
      expect(value).not.toMatch(/Fort Lauderdale/);
    }
  });
});
