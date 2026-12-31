// Design audit, 2026-12-31 (owner: "Fix and do all recommendations"). Five
// design skills were run over the 48 New Wave IT pages as audits; these are the
// mechanical findings they agreed on, held so they do not come back:
//   - nothing animates every property at once (`transition-all`);
//   - no text under 12px;
//   - the hero's height does not use `vh`, which jumps under a phone's toolbar;
//   - long text keeps to a readable measure (60ch) instead of the 768px column;
//   - page titles balance their lines;
//   - the floating quick-nav comes after the page in the tab order.
// The rendered checks live beside their components (homeTheme, Navbar, Footer,
// FaqSection, SharedBrandSurfaces); this file reads the source.

import { readdirSync, readFileSync } from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';

const ROOT = path.resolve(__dirname, '../..');
const rel = (file: string) => path.relative(ROOT, file).split(path.sep).join('/');
const read = (name: string) => readFileSync(path.join(ROOT, name), 'utf8');

const files = (dir: string): string[] =>
  readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) return files(full);
    return /\.(tsx|css)$/.test(entry.name) && !/\.test\.tsx$/.test(entry.name) ? [full] : [];
  });

const sources = [...files(path.join(ROOT, 'src/components')), ...files(path.join(ROOT, 'src/pages')), path.join(ROOT, 'src/index.css')];

const offenders = (pattern: RegExp): string[] =>
  sources.flatMap((file) =>
    readFileSync(file, 'utf8')
      .split('\n')
      .map((line, index) => (pattern.test(line) ? `${rel(file)}:${index + 1}` : null))
      .filter((hit): hit is string => hit !== null),
  );

describe('the design floor on the New Wave IT pages', () => {
  it('reads the components, the pages and the stylesheet', () => {
    const names = sources.map(rel);
    expect(names.length).toBeGreaterThan(100);
    for (const expected of ['src/components/Services.tsx', 'src/components/Footer.tsx', 'src/components/hero/heroScene.css', 'src/index.css']) {
      expect(names).toContain(expected);
    }
  });

  it('never animates every property at once', () => {
    expect(offenders(/transition-all|transition:\s*all\b/)).toEqual([]);
  });

  it('sets no text under 12px', () => {
    // The hero drawing's node labels are SVG text inside an aria-hidden picture, sized in the drawing's own units.
    const isDrawingLabel = (hit: string) => {
      const name = hit.slice(0, hit.lastIndexOf(':'));
      const line = Number(hit.slice(hit.lastIndexOf(':') + 1));
      if (name !== 'src/components/hero/heroScene.css') return false;
      const selector = read(name).split('\n').slice(0, line).reverse().find((text) => text.includes('{')) ?? '';
      return selector.includes('.nw-hero-node-label');
    };
    expect(offenders(/text-\[(?:[0-9]|1[01])px\]|font-size:\s*(?:[0-9]|1[01])px/).filter((hit) => !isDrawingLabel(hit))).toEqual([]);
    expect(read('src/components/hero/heroScene.css')).toMatch(/\.nw-hero-eyebrow\s*\{[^}]*font-size:\s*12px/);
  });

  it('sizes the hero in svh, not vh', () => {
    const hero = read('src/components/Hero.tsx');
    expect(hero).toContain('sm:min-h-[82svh]');
    expect(hero).not.toMatch(/min-h-\[\d+vh\]/);
  });

  it('keeps long text to a 60ch measure', () => {
    expect(read('src/components/brand/ServiceCategoryPage.tsx')).toMatch(/nw-measure mt-6 space-y-4 text-base leading-relaxed/);
    expect(read('src/components/brand/FaqSection.tsx')).toContain('nw-measure mt-8');
    expect(read('src/pages/ServiceGuidePage.tsx').match(/nw-measure/g)?.length).toBe(3);
    // The legal pages narrow their paragraphs and list items, not their tables.
    expect(read('src/index.css')).toMatch(/\.nw-measure,\s*\.legal-document p,\s*\.legal-document li\s*\{\s*max-width:\s*60ch;/);
  });

  it('balances the lines of every page title', () => {
    expect(read('src/components/brand/PageHeader.tsx')).toMatch(/<h1 className="nw-display text-balance /);
    expect(read('src/index.css')).toMatch(/\.text-balance\s*\{\s*text-wrap:\s*balance;/);
  });

  it('puts the floating quick-nav after the page in the document, so it is not the first tab stop', () => {
    const app = read('src/App.tsx');
    expect(app.indexOf('<SiteQuickNav />')).toBeGreaterThan(app.indexOf('</Routes>'));
    expect(app.indexOf('<SiteBackground />')).toBeLessThan(app.indexOf('<Routes>'));
    expect(app.match(/<FloatingNav \/>/g)?.length).toBe(1);
  });
});
