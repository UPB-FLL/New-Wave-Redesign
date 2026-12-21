// Owner, 2026-12-21: "remove the huntress partner from the page, they dont
// need to know whats in our stack". The site states its Microsoft and Cisco
// partnerships, and never names the security vendors behind Seawall. The CMS
// copy is changed by migration 20261221120000; this test holds the code.

import { readdirSync, readFileSync } from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import { LLMS_PARTNERS } from '../../lib/llmsTxt';

const ROOT = path.resolve(__dirname, '../../..');
const files = (dir: string): string[] =>
  readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) return files(full);
    return /\.(tsx?|html|txt|xml|json)$/.test(entry.name) && !/\.test\.tsx?$/.test(entry.name) ? [full] : [];
  });

describe('the stack behind the site', () => {
  const sources = [...files(path.join(ROOT, 'src')), ...files(path.join(ROOT, 'public')).filter((file) => !file.includes(`${path.sep}brand${path.sep}`)), path.join(ROOT, 'index.html')];

  it('is never named on a page: no Huntress, as a partner or a tool', () => {
    expect(sources.length).toBeGreaterThan(100);
    for (const file of sources) expect(readFileSync(file, 'utf8'), path.relative(ROOT, file)).not.toMatch(/huntress/i);
  });

  it('leaves Microsoft and Cisco as the partners llms.txt states', () => {
    expect([...LLMS_PARTNERS]).toEqual(['Microsoft', 'Cisco']);
  });
});
