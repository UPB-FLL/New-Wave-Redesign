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

  // Owner, 2027-01-01: "Option A" from the link-arrow mockups. 186 arrows followed
  // link and button text on 30 pages; buttons are plain now and a text link is
  // underlined instead. The hero picture's three rows keep theirs.
  it('puts no arrow after link or button text', () => {
    const uses = (icon: RegExp) => sources.filter((file) => icon.test(readFileSync(file, 'utf8'))).map(rel);
    expect(uses(/\bArrowRight\b/)).toEqual([]);
    expect(uses(/\bArrowUpRight\b/)).toEqual(['src/components/hero/HeroScene.tsx']);
    // An arrow typed as a character after a label.
    expect(offenders(/>[^<{]*\s(?:→|->|»)\s*</)).toEqual([]);
  });

  it('underlines a text link in a colour that shows on its ground', () => {
    const css = read('src/index.css');
    expect(css).toMatch(/\.nw-link\s*\{\s*text-decoration-line:\s*underline;\s*text-decoration-thickness:\s*2px;\s*text-underline-offset:\s*4px;\s*\}/);
    // No decoration colour of its own: the line takes the link's colour.
    expect(css.match(/\.nw-link\s*\{[^}]*\}/)?.[0]).not.toMatch(/text-decoration-color/);

    const luminance = (hex: string) => {
      const [r, g, b] = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255).map((c) => (c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4));
      return 0.2126 * r + 0.7152 * g + 0.0722 * b;
    };
    const contrast = (a: string, b: string) => {
      const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x);
      return (hi + 0.05) / (lo + 0.05);
    };
    const TIDE = '#317B92', CYAN = '#31C6CF', NAVY = '#101E2D', DEEP = '#09131D', WHITE = '#FFFFFF', CLOUD = '#F7FAFB';
    // Light bands: the link and its line are Tide Blue.
    for (const ground of [WHITE, CLOUD]) expect(contrast(TIDE, ground)).toBeGreaterThanOrEqual(4.5);
    // Dark bands: Signal Cyan.
    for (const ground of [NAVY, DEEP]) expect(contrast(CYAN, ground)).toBeGreaterThanOrEqual(4.5);
    // Why the line is not Signal Cyan on a light band, as the mockup drew it.
    expect(contrast(CYAN, WHITE)).toBeLessThan(3);
  });

  it('marks each link that lost its arrow with the underline', () => {
    const uses: Record<string, number> = {
      'src/components/brand/RelatedLinks.tsx': 1,
      'src/components/brand/ServiceCategoryPage.tsx': 2,
      'src/components/AreasWeServe.tsx': 2,
      'src/components/pricing/SeawallPackage.tsx': 1,
      'src/components/cybersecurity/CybersecurityServices.tsx': 1,
      'src/components/Services.tsx': 1,
      'src/components/Navbar.tsx': 2,
      'src/pages/BlogPage.tsx': 1,
      'src/pages/SouthFloridaServiceAreasPage.tsx': 2,
    };
    for (const [file, count] of Object.entries(uses)) expect(read(file).match(/\bnw-link\b/g)?.length, file).toBe(count);
  });

  // Owner, 2027-01-01: "Yes" to bringing the South Florida page's six service links
  // in line. A Signal Cyan line on a light band is 2.08:1, so no underline is given
  // that colour. The policy and legal pages' in-text links still are (left as found).
  it('draws no new underline in Signal Cyan', () => {
    const files = [...new Set(offenders(/decoration-\[var\(--nw-signal-cyan\)\]|decoration-brand-signal-cyan/).map((hit) => hit.split(':')[0]))].sort();
    expect(files).toEqual([
      'src/components/legal/LegalDocument.tsx',
      'src/pages/CookiePolicyPage.tsx',
      'src/pages/LegalMasterServicesAgreementPage.tsx',
      'src/pages/PrivacyPolicyPage.tsx',
      'src/pages/TermsAndConditionsPage.tsx',
    ]);
  });

  // Owner, 2027-01-01: "no moving images or true design engineering". The motion
  // that was added follows the rules read from emilkowalski/skills and
  // thinhledev/human-design: one scene a page, transform and opacity only,
  // nothing moving for a reader who asks for reduced motion or while off screen.
  it('moves the service picture only with motion on and the picture on screen', () => {
    const css = read('src/components/brand/serviceScene.css');
    const rules = css.split('}').map((rule) => rule.trim()).filter((rule) => /(^|[\s;{])animation:/.test(rule) && !rule.includes('animation: none'));
    // The hub's ping and the ring that leaves a part as the light reaches it.
    expect(rules).toHaveLength(2);
    for (const rule of rules) expect(rule.split('{')[0]).toContain("[data-motion='on'][data-visible='yes']");
    expect(css).toMatch(/@media \(prefers-reduced-motion: reduce\)\s*\{[^}]*animation: none !important/);
    expect(css).not.toMatch(/transition:\s*all|\b(width|height|top|left|margin|padding)\s+\d+m?s/);
    expect(read('src/components/brand/ServiceScene.tsx')).toMatch(/aria-hidden="true"/);
  });

  it('gives buttons press feedback, and loops a light or slides a bar only when motion is welcome', () => {
    const css = read('src/index.css');
    expect(css).toMatch(/\.btn-primary:not\(\.nwse-root \*\):active,\s*\.btn-ghost-dark:not\(\.nwse-root \*\):active\s*\{\s*transform:\s*scale\(0\.97\);/);
    for (const name of ['nw-cta-strip-light', 'nw-phone-bar-in']) {
      const uses = [...css.matchAll(new RegExp(`animation:\\s*${name}\\b`, 'g'))];
      expect(uses, name).toHaveLength(1);
      const before = css.slice(0, uses[0].index);
      expect(before.slice(before.lastIndexOf('@media')), name).toMatch(/^@media \(prefers-reduced-motion: no-preference\)\s*\{[^}]*\{[^}]*$/);
    }
  });

  it('marks a repeated call to action so snippets and llms-full.txt leave it out', () => {
    expect(read('src/components/brand/CtaStrip.tsx')).toMatch(/<aside[^>]*data-nosnippet=""/);
    expect(read('src/components/brand/FaqSection.tsx')).toMatch(/<aside[^>]*data-nosnippet=""/);
    expect(read('src/lib/llmsTxt.ts')).toContain("element.attrs['data-nosnippet'] !== undefined");
  });

  // Owner, 2027-01-01 ("merge then continue"): one phone bar for every selling page, drawn by the
  // app after the routes (so it is last in the tab order) and keyed by the page, so it reads that
  // page's own button. No page draws a bar of its own.
  it('draws the phone bar once, in the app, after the routes', () => {
    const app = read('src/App.tsx');
    expect(app).toMatch(/showsPhoneBar\(pathname\) \? <PhoneBar key=\{pathname\} \/> : null/);
    expect(app.indexOf('<SitePhoneBar />')).toBeGreaterThan(app.indexOf('</Routes>'));
    expect(app.indexOf('<SitePhoneBar />')).toBeGreaterThan(app.indexOf('<SiteQuickNav />'));
    const pages = sources.filter((file) => /<PhoneBar\b/.test(readFileSync(file, 'utf8'))).map(rel);
    expect(pages).toEqual([]);
  });

  // Owner, 2027-01-01: "Match the wording". A service page sets one label (assessmentLabel); there is
  // no second field for the closing band to drift on, and /cybersecurity's three buttons share a constant.
  it('gives a page one label for its next step', () => {
    const pages = sources.filter((file) => /\bctaLabel\b/.test(readFileSync(file, 'utf8'))).map(rel);
    expect(pages).toEqual([]);
    expect(read('src/components/brand/ServiceCategoryPage.tsx')).toMatch(/<CtaBand[\s\S]*?actionLabel=\{actionLabel\}/);
    for (const file of ['src/components/cybersecurity/CybersecurityHero.tsx', 'src/components/cybersecurity/CyberSecurityCTA.tsx', 'src/pages/CybersecurityPage.tsx']) {
      expect(read(file), file).toContain('CYBERSECURITY_ACTION');
      expect(read(file), file).not.toMatch(/(Get a security|Schedule an) assessment/);
    }
  });
});
