import { describe, expect, it } from 'vitest';
import { showsPhoneBar } from './phoneBarPaths';

// Owner, 2027-01-01: "engage customers with a CTA". On a phone the bar keeps
// Call and the page's next step in reach, on the pages that sell something.
describe('showsPhoneBar', () => {
  it('is on for the pages that sell something', () => {
    for (const path of ['/', '/services', '/why-us', '/about', '/pricing', '/cybersecurity', '/service-category/cybersecurity', '/service-category/cybersecurity/seawall', '/l/managed-it-guide', '/it-support-boca-raton', '/managed-it-services-miami', '/managed-it-services-south-florida', '/service/network-security', '/threat/ransomware', '/services/']) {
      expect(showsPhoneBar(path), path).toBe(true);
    }
  });

  it('is off where the page is a form, a document, the blog, or not New Wave IT', () => {
    for (const path of ['/contact', '/support', '/status', '/blog', '/blog/a-post', '/privacy-policy', '/terms-and-conditions', '/cookie-policy', '/legal', '/legal/master-services-agreement', '/codenest', '/review', '/admin', '/admin/blog', '/groundswell', '/groundswell/customers', '/social-engineering', '/social-engineering/contact', '/no-such-page']) {
      expect(showsPhoneBar(path), path).toBe(false);
    }
  });
});
