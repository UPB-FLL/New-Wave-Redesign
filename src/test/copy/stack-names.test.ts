// Owner, 2026-12-21: "remove the huntress partner from the page, they dont
// need to know whats in our stack", then "remove the other tools from the
// pages too". The site states its Microsoft and Cisco partnerships, and never
// lists the tools the team runs: no Huntress, NinjaOne, ConnectWise,
// Cloudflare or SuperOps. The legal disclosures are the one exception: the
// Cookie Policy and the Schedule of Third-Party Services name the providers
// that set cookies or handle data, which is what they are for. The Privacy
// Policy describes its providers by role (owner, 2026-12-22).
// The CMS copy is changed by migration 20261221120000; this test holds the code.

import { readdirSync, readFileSync } from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import { LLMS_PARTNERS } from '../../lib/llmsTxt';
import { IT_PAGE_META } from '../../lib/routeMeta';

const ROOT = path.resolve(__dirname, '../../..');
const files = (dir: string): string[] =>
  readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) return files(full);
    return /\.(tsx?|html|txt|xml|json)$/.test(entry.name) && !/\.test\.tsx?$/.test(entry.name) ? [full] : [];
  });

/** Pages whose job is to name the providers that handle data or set cookies. */
const LEGAL_DISCLOSURES = ['CookiePolicyPage.tsx', 'LegalScheduleOfThirdPartyServicesPage.tsx'].map((name) =>
  path.join(ROOT, 'src', 'pages', name),
);

describe('the stack behind the site', () => {
  const sources = [...files(path.join(ROOT, 'src')), ...files(path.join(ROOT, 'public')).filter((file) => !file.includes(`${path.sep}brand${path.sep}`)), path.join(ROOT, 'index.html')];
  const read = (file: string) => readFileSync(file, 'utf8');

  it('is never named on a page: no Huntress, NinjaOne or ConnectWise, and no list of the tools the team runs', () => {
    expect(sources.length).toBeGreaterThan(100);
    for (const file of sources) expect(read(file), path.relative(ROOT, file)).not.toMatch(/huntress|ninjaone|connectwise|tools (?:its|the) team runs/i);
  });

  it('names the support portal and content providers only in the legal disclosures', () => {
    for (const file of sources.filter((source) => !LEGAL_DISCLOSURES.includes(source))) {
      expect(read(file), path.relative(ROOT, file)).not.toMatch(/\bSuperOps\b|Cloudflare/);
    }
    for (const meta of Object.values(IT_PAGE_META)) {
      expect(`${meta.title} ${meta.description} ${meta.keywords ?? ''}`).not.toMatch(/superops|cloudflare|ninjaone|connectwise|huntress/i);
    }
  });

  it('keeps the Privacy Policy to roles: no stack vendor by name', () => {
    const policy = read(path.join(ROOT, 'src', 'pages', 'PrivacyPolicyPage.tsx'));
    expect(policy).not.toMatch(/supabase|resend|superops|twilio|cloudflare|\bVercel\b(?! Analytics)/i);
  });

  it('leaves Microsoft and Cisco as the partners llms.txt states', () => {
    expect([...LLMS_PARTNERS]).toEqual(['Microsoft', 'Cisco']);
  });
});
