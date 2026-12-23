// @vitest-environment node
// Owner, 2026-12-23: the site says where the office is and which counties it
// serves, never where there is no office. It implies no second office either:
// the local pages give the Fort Lauderdale address.

import { describe, expect, it } from 'vitest';
import { isPrerenderedItPath, renderItPage } from '../../lib/prerenderBody';
import { prerenderedItRoutes } from '../../lib/routeMeta';

const NO_OFFICE = /\b(?:no|none)\s+(?:other\s+|second\s+|branch\s+|local\s+)?offices?\b|not\s+have\s+an?\s+(?:\w+\s+)?office|without\s+an\s+office|have\s+an\s+office\s+in\s+(?:Miami|Boca|West Palm|Palm Beach)|none\s+in\s+(?:Miami|Boca|West Palm|Palm Beach)/i;

const page = (path: string) => {
  const { bodyHtml, jsonLd } = renderItPage(path);
  return `${bodyHtml.replace(/<[^>]+>/g, ' ')} ${JSON.stringify(jsonLd ?? '')}`.replace(/\s+/g, ' ');
};

describe('no page says where there is no office', () => {
  it.each(['/', ...prerenderedItRoutes().map((route) => route.path).filter(isPrerenderedItPath)])('%s', (path) => {
    expect(page(path)).not.toMatch(NO_OFFICE);
  });

  it.each(['/managed-it-services-miami', '/it-support-boca-raton', '/managed-it-services-west-palm-beach'])('%s gives the Fort Lauderdale address', (path) => {
    expect(page(path)).toContain('710 NW 5th Ave, Suite 1072, Fort Lauderdale, FL 33311');
  });
});
