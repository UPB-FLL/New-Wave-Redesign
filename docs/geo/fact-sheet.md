# New Wave IT — fact sheet

The one list of facts the site, its schema, `llms.txt` and meta tags may
state. Every row cites the file or table it came from. A fact without a row
here stays out of the copy. Status values: **source-backed** (a system of
record says it), **site-only** (the site asserts it and nothing else does;
needs owner confirmation), **contradicted** (two sources disagree),
**owner-confirmed, <date>** (the owner answered).

Built 2026-10-26 in Phase 1 of the GEO audit from: Supabase `site_content`
(project `edtwdybotkatgsglqrpw`), `pricing_units`, `blog_posts`, the shell
JSON-LD in `index.html`, the code fallbacks in `src/`, `CLAUDE.md`'s change
log, and the Google Business Profile as returned by a Google Maps search on
2026-10-26. No fact below has been changed on the site yet.

Updated 2026-11-12 for the South Florida change: the service area (section
4), the geo coordinates (section 2), the profiles in `sameAs` (section 7),
where code takes prices from (section 5), the homepage head and the four new
local pages (section 12), and the questions still open (section 13).

## 1. Identity

| Fact | Value | Source | Status |
|---|---|---|---|
| Legal / trading name | New Wave IT | `index.html` JSON-LD `name`; CMS `footer.tagline` | source-backed (site + Google listing title "New Wave IT") |
| Alternate name | New Wave IT FL | `index.html` JSON-LD `alternateName` | site-only |
| What it is | Managed service provider (MSP): managed IT services, IT support, cybersecurity, cloud and network services for businesses in Broward, Miami-Dade and Palm Beach counties | `index.html` JSON-LD descriptions (one text on all three nodes since 2026-11-12, see section 12); CMS `services.cards` | source-backed (site). The earlier descriptions said "trusted" and "24/7 IT support", neither owner-confirmed; what "24/7" covers beyond the emergency line is an owner question (section 13) |
| Google category | Computer support and services | Google listing (SearchAPI google_maps, 2026-10-26) | source-backed (GBP) |
| Website | https://www.newwaveitfl.com | canonical on every page | source-backed; the Google listing links the apex `https://newwaveitfl.com/`, which 307s to www (works, but not identical) |
| Founding year | 2022 | `index.html` JSON-LD `foundingDate` (was 2009, unsourced) | owner-confirmed, 2026-10-26 |
| Employees | 5–10 | `index.html` JSON-LD `numberOfEmployees` (was 10–50, unsourced) | owner-confirmed, 2026-10-26 |
| Divisions | "New Wave: Social Engineering" (growth marketing), GroundSwell (its research engine) | `src/divisions/socialEngineering/` | source-backed (site) |

## 2. Contact (NAP)

| Fact | Value | Source | Status |
|---|---|---|---|
| Street address | 710 NW 5th Ave, Suite 1072, Fort Lauderdale, FL 33311 | CMS `contact.address` + `contact.address_city`, `footer.address`; `index.html` JSON-LD; code fallbacks in `Footer.tsx`, `Contact.tsx`, `contactDetails.ts` | owner-confirmed, 2026-10-26 (a staffed office). The Google listing still shows no street address and a pin at 26.9412, −81.4974 (Highlands County); the owner is updating the profile |
| Phone | (561) 564-1846 / +1 561-564-1846 | CMS `contact.phone`, `footer.phone`, `hero.phone`; Google listing; `CLAUDE.md` 2026-10-21 ("the Google Business Profile's") | owner-confirmed, 2026-10-26 |
| Email | support@newwaveitfl.com | CMS `contact.email`, `footer.email`; JSON-LD | source-backed (site) |
| Geo coordinates | 26.1324, −80.1484 | `index.html` JSON-LD `geo`, and the `geo.position` and `ICBM` meta tags | source-backed: Google's Geocoding API for "710 NW 5th Ave, Fort Lauderdale, FL 33311" on 2026-11-12 returned 26.132399, −80.1484249 at rooftop precision. The earlier value (26.1224, −80.1373) was a downtown centroid about 1.6 km away. The GBP pin differed on 2026-10-26 (see address) |
| Stale phone fallback | (954) 372-5100 | `src/pages/SupportPage.tsx:60` code fallback (masked by CMS) | not a fact; code defect, **fixed 2026-10-27** (the fallback is (561) 564-1846) |
| Fictional placeholder | (954) 555-0100 | `Contact.tsx` input placeholder; `contactDetails.ts` `PLACEHOLDER_PHONE` | not a fact; by design |

## 3. Hours

| Statement | Where | Status |
|---|---|---|
| Open 00:00–23:59, Monday–Sunday | `index.html` JSON-LD `openingHoursSpecification` | contradicted |
| "Mon–Fri, 8am–6pm" (under the address) | CMS `contact.address_sub` | contradicted |
| "24/7 for emergencies" (under the phone) | CMS `contact.phone_sub` | contradicted |
| "24/7 IT Support — Always On, Always Ready"; "24/7 Service and monitoring" | CMS `hero.badge`, `hero.stats`, `whyus.feature_cards[0]`, `services.cards` | contradicted (consistent with each other; the question is what "24/7" covers: monitoring, emergency line, or office) |
| Mon 8 AM–6 PM, Tue 8 AM–6 PM, Wed 8 PM–12 AM, Thu 12 AM–6 PM & 8 PM–12 AM, Fri 12 AM–6 PM, Sat 8 PM–12 AM, Sun 12 AM–6 PM | Google Business Profile (2026-10-26) | contradicted; looks mis-entered |
| Support tiers: "8am-5pm M-F" (Standard), "7am-9pm M-F" (Priority), "24/7/365" (Premium) | CMS `pricing.tiers` | contradicted with the 8am–6pm line |

**Settled, owner-confirmed 2026-10-26**: office hours Mon–Fri 8am–6pm; a 24/7
emergency line. The CMS lines already say this. The schema's
`openingHoursSpecification` now reads Mon–Fri 08:00–18:00 and a `contactPoint`
of type "emergency" carries the 24/7 line. The Google Business Profile's
schedule still has to be corrected by the owner in the profile itself.

## 4. Services and service area

| Fact | Value | Source | Status |
|---|---|---|---|
| Services | Cybersecurity; Live IT Support; IT Repair & Upgrades; Managed IT Services; Cloud Solutions (incl. Microsoft 365); Network Infrastructure | CMS `services.cards`; `index.html` `hasOfferCatalog` (adds "Healthcare IT & HIPAA Compliance") | source-backed (site) |
| Industry pages | Healthcare, Family offices, Luxury, Cellular DAS & public safety | `public/sitemap.xml`, `src/pages/*ServicePage.tsx` | source-backed (site) |
| Service area | Broward, Miami-Dade and Palm Beach counties (South Florida), served from the Fort Lauderdale office; there is no office in Miami-Dade or Palm Beach County, which the site neither says (owner, 2026-12-23, section 11) nor contradicts: never imply an office there. Cities the pages name as places served: Broward: Fort Lauderdale, Hollywood, Pompano Beach, Coral Springs, Plantation, Pembroke Pines; Miami-Dade: Miami, Miami Beach, Coral Gables, Doral, Hialeah, Aventura; Palm Beach: Boca Raton, Delray Beach, Boynton Beach, West Palm Beach, Palm Beach Gardens, Jupiter | the owner, 2026-11-12: "yes we serve miami-dade and palm beach"; `index.html` JSON-LD `areaServed` (Fort Lauderdale, Miami, Boca Raton, Pompano Beach, Hollywood, West Palm Beach, South Florida, and the three counties, each with its Wikipedia `sameAs`); the local pages (section 12) | **owner-confirmed, 2026-11-12** for the three counties. The cities are named as places inside those counties, not as offices |
| "Remote & on-site support" | CMS `services.cards[1]` | owner-confirmed, 2026-12-23: on-site visits are made in all three counties (section 11) |

## 5. Pricing

Two independent price lists exist and neither cites the other.

| Fact | Value | Source | Status |
|---|---|---|---|
| Per-unit rates (cents → dollars/month) | Employees (user accounts) $5.00 · Server $175.00 · Computers $105.00 · Location network monitoring $50.00 · Office 365 licensing only $32.00 · Office 365 licensing and email $38.00 | table `pricing_units` (all `active`, updated 2026-08-15); the same four figures are written into `src/pages/ITSupportFortLauderdalePage.tsx:41-43` and `ManagedITFortLauderdalePage.tsx:40-42` as "from our published price list" | source-backed (DB = landing pages). The repo's seed migration `20260503000000_create_pricing_units.sql` holds older values ($50 computers, $20 locations, no server); the live table is the truth. |
| Tiers | SaaS Starter $199/mo (≤5 users), Professional $599 (≤25), Enterprise $1,299 (unlimited); HaaS Basic $299 (≤10 devices), Professional $699 (≤50), Enterprise $1,499; Support Standard $85–150/hr (8am–5pm M–F), Priority $125–200/hr (7am–9pm M–F), 24/7 Premium $175–300/hr | CMS `pricing.tiers` (updated 2026-05-03); **never rendered**: `PricingPage.tsx` reads only the pricing headline keys and shows the quote builder | **retired, owner-confirmed 2026-10-26**: migration `20261103120000` deletes the row (guarded on its md5; snapshot and exact-restore SQL in `docs/geo/evidence/2026-10-26/` and `supabase/rollbacks/`), and the admin editor's Tiers block is gone |
| Where code takes prices from | `PUBLISHED_RATES` in `src/lib/publishedRates.ts`: the six per-unit rates above, each with its unit, and the helpers that write them into copy (`usd`, `ratesSentence`) | `src/lib/publishedRates.ts`; `ratesDiffer()` there, called from `src/lib/prerenderContent.ts` | source-backed (code), since 2026-11-12: the one place code takes a price from (the local and service pages, the `/pricing` meta description, `llms.txt`). The build compares it with `pricing_units` and warns, naming each difference; `/pricing` then shows its table without the sentences that state a rate. The table on `/pricing` is always the table's own rows |
| Seawall, the optional security package | $40.00 per endpoint (each protected computer or server) per month; managed EDR and a 24/7 SOC come only with it, never with the per-unit rates above | the owner's current managed services agreement, Addendum A (A.1 what it includes, A.3 the fee), as sent to a client on 2026-12-18; owner, 2026-12-21: "have Seawall as an option vs on every endpoint, and have SOC and EDR as optional packages with the cost we used for [that client's] MSA" | owner-confirmed, 2026-12-21. `SEAWALL_RATE` in `src/lib/publishedRates.ts` (not a `pricing_units` row: `ratesDiffer()` does not check it and the quote builder does not list it). The agreement also raises the fee 5% each service year and requires every computer and server to be enrolled; the site states neither (section 12a) |
| "Flat-rate transparent pricing"; "Published per-device rates"; "No long-term contracts required" | `whyus.proof_points`, `hero.stats` (CMS `trustbar.items` no longer shows: the homepage carousel was removed on 2026-12-21, section 11) | site-only; the contract term behind "no long-term contract" is an owner question (section 13) |

## 6. Partnerships, credentials, claims

| Claim | Source | Status |
|---|---|---|
| Microsoft partner, Cisco partner | CMS `whyus.feature_cards[1]` (the homepage carousel's partner cards, `trustbar.items`, were removed on 2026-12-21, section 11); `CLAUDE.md` 2026-10-21: "only documented partnerships are claimed" | owner-confirmed, 2026-10-21 (per CLAUDE.md; the documents themselves are not in the repo). The Huntress partnership is no longer stated anywhere on the site (owner, 2026-12-21: "they dont need to know whats in our stack"; migration `20261221120000` for the CMS card, `src/test/copy/stack-names.test.ts` for the code). The unread `trustbar.items` row dropped its Huntress item on 2026-12-23 (migration `20261223120000`) |
| "Certified engineers" / "Industry-certified technicians" / "Certified engineers on standby 24/7" | CMS `about.paragraph1`, `hero.subheadline`, `about.team_sub` | owner-confirmed, 2026-10-27 (kept as a general description; no certification is named, and none may be added without a document) |
| "Dedicated project manager" on every engagement; "Dedicated account manager for every client" | CMS `whyus.feature_cards[2]`, `whyus.proof_points[3]` | owner-confirmed, 2026-10-27 |
| "We respond within one business day" (contact form) | CMS `contact.email_sub`, `contact.subheadline`, `contact.success_body`; code fallbacks in `Contact.tsx`; `routeMeta.ts` /contact description; `ITSupportFortLauderdalePage.tsx` CTA | **dropped, owner-confirmed 2026-10-26**: migration `20261102120000` rewrites the three rows (guarded on their md5; snapshot and restore SQL kept), the code says "will reach out" / "will contact you" with no time, and `src/test/copy/response-time-claims.test.ts` forbids a promise coming back |
| "Trusted by businesses across South Florida" | CMS `trustbar.heading` | removed from the site 2026-12-21 with the homepage carousel (section 11); the CMS row stays, unread |
| "Enterprise-grade" security; "Compliance audits"; "HIPAA readiness", "SOC 2 audit prep" | CMS `services.cards`, cybersecurity hero (code) | site-only; `CLAUDE.md` 2026-10-21 removed certification claims (no SOC 2 Type II, "HIPAA Compliant" etc.), so only *work offered* is claimed |
| Industries served: healthcare, legal, finance | CMS `about.paragraph3` | site-only |
| Ratings, review counts, testimonials, awards, "voted best" | none on the live IT site (removed 2026-10-15); `seo_pages` rows (not routed) contain "40% decrease in downtime", "within one hour", "case studies", "customer testimonials" | absent from live copy; the unrouted rows must not be published as they stand |

## 7. Profiles (for `sameAs`)

| Profile | URL | Source | Status |
|---|---|---|---|
| LinkedIn | https://www.linkedin.com/company/new-wave-it | `index.html` JSON-LD until 2026-11-12 | **removed from `sameAs`, 2026-11-12**: 404 to an anonymous fetch on 2026-10-26, Google has no such page indexed, and the owner has not confirmed it. Owner question (section 13) |
| Facebook | https://www.facebook.com/newwaveitfl | `index.html` JSON-LD `sameAs` | redirects to login; ownership unconfirmed; left in place. Owner question (section 13) |
| Google Business Profile | place id `ChIJm5g0rvtBWA0R5GAmemjZwh0`, kgmid `/g/11zxq1dhz3`; Maps URL `https://www.google.com/maps?cid=2144515415330939108` | Google Maps search 2026-10-26; the CID is that place id decoded (its last eight bytes, a little-endian integer; a test checks the two agree) | source-backed (GBP). In `index.html` as `hasMap` and in `sameAs` since 2026-11-12. `/review` redirects (temporary, `vercel.json`) to the listing's review form, `https://search.google.com/local/writereview?placeid=ChIJm5g0rvtBWA0R5GAmemjZwh0`. On 2026-10-26 the listing showed no address |
| Instagram, YouTube, Yelp, X | none listed | — | owner question (section 13) |

## 8. Blog

| Fact | Value | Source | Status |
|---|---|---|---|
| Posts | 8, all published, author "New Wave IT Team", 2026-09-24 → 2026-10-25, weekly | `blog_posts` | source-backed (DB) |
| Byline in schema | `BlogPosting.author` = Organization `#organization` | live JSON-LD | source-backed; already a brand byline |
| Generator | Weekly `pg_cron` → `/api/blog/generate-post` with `reviewDraft` quality gate (no statistics, no cited studies, no external links) | `CLAUDE.md` 2026-09-24; `api/_lib/blogQuality.ts` | source-backed (code) — an automation owns this table |

## 9. Contradictions in the live copy (summary)

1. **Hours** (settled 2026-10-26): office Mon–Fri 8am–6pm with a 24/7 emergency line. Schema corrected in this PR; the CMS already said so; the Google Business Profile schedule is the owner's to fix.
2. **Address / location** (settled 2026-10-26): the suite is a staffed office; the site is right. The Google listing (no address, pin ~100 miles away, apex website URL) is being corrected by the owner in the profile.
3. **Website on GBP**: apex `newwaveitfl.com` vs the site's canonical `www.`.
4. **Pricing** (settled 2026-10-26): `pricing_units` is the published price list and feeds the quote builder on `/pricing`; the CMS `pricing.tiers` row was a dormant list the page never rendered, and is retired by migration `20261103120000`. `pricing.subheadline` takes the code default ("Select the services you need and get an instant estimate. Our team will follow up with a customized proposal.") by migration `20261102120000`.
5. **Response times** (settled 2026-10-26): every promise is dropped; the tiers that carried the hourly ones are retired.
6. **Service list**: schema `hasOfferCatalog` has seven offers (adds Healthcare IT & HIPAA Compliance); the CMS shows six cards; the sitemap has ten category pages. Since 2026-11-12 each offer names its page under `/service-category/` (`itemOffered.url`); no offer was added or removed.


## 10. Claims that live only in code constants (live pages)

From a file-by-file sweep of `src/pages` and `src/components` (division,
admin and API excluded). Each is site-only unless noted. Line numbers are at
commit `00eb73e`.

| Claim | Where | Note |
|---|---|---|
| "Real-time service status … Updated every 5 minutes"; a table of named SaaS and ISP services with uptime figures (Microsoft 365 99.95 %, Google Workspace 99.98 %, AWS 99.99 %, … Spectrum 99.45 % "degraded") and "2 min ago" / "5 min ago" check times | `src/pages/StatusPage.tsx:16-28, 60-66` | **Hard-coded fallbacks with no data source**; the CMS has no `status` rows, so this is what `/status` shows. The page presents invented figures as live monitoring. **Replaced 2026-10-27** (owner's call, §11): each service links to its provider's own status page (`src/lib/statusPages.ts`); the page states no status, uptime or check time. |
| "99.7 % detection rate", "15M+ emails scanned daily", "10 Tbps mitigation capacity", "<60s mean detection time", "5M+ packets inspected/sec", "100 % audit readiness" | `src/components/cybersecurity/ThreatProtection.tsx:17-24` (rendered on `/cybersecurity`) | Unsourced figures. **Removed 2026-10-27.** |
| "The average breach costs organizations $4.45 million." | `src/pages/CybersecurityServicePage.tsx:31` | Matches IBM's 2023 Cost of a Data Breach global average, but no citation is given and the figure is now out of date. **Removed 2026-10-27.** |
| "dedicated engineers responding in minutes"; "Sub-hour response times" | `src/pages/LiveITSupportServicePage.tsx:10, 13` | **dropped 2026-10-26** ("from dedicated engineers"; "Priority handling for critical issues", which the page's own details already state) |
| "Results in 5 days"; "90-Day Roadmap"; "from certified analysts" | `src/components/cybersecurity/CyberSecurityCTA.tsx:7, 20, 26` | "Results in 5 days" **removed 2026-10-27**; the other two stand. |
| "Week 1", "Week 1-2", "Week 2-4"; "Certified engineers handle implementation" | `src/components/cybersecurity/SecurityProcess.tsx:5-8` | |
| HIPAA, PCI-DSS, SOC 2 (Type I & II audit prep), GDPR ("72-hour breach notification"), ISO 27001 ("Annual surveillance audits"), NIST CSF; "Audit-ready from day one." | `src/components/cybersecurity/ComplianceFrameworks.tsx:5-20` | Framework *work offered*, not certifications held; consistent with the 2026-10-21 rule. |
| "Support for HIPAA, PCI-DSS, SOC 2"; "24/7 SOC monitoring", "penetration testing", "forensic investigation" | `src/pages/CybersecurityServicePage.tsx:13, 21, 54` | |
| "HIPAA-compliant IT infrastructure" | `src/pages/HealthcareServicePage.tsx:10, 13, 52`; `src/components/Services.tsx:359` | "HIPAA-compliant" describes the systems built; the site no longer claims a certification. |
| "Azure, AWS, and Google Cloud" | `src/pages/CloudSolutionsServicePage.tsx:12, 57` | |
| "Fiber cabling & installation", "WiFi 6 mesh deployment" | `src/pages/NetworkInfrastructureServicePage.tsx:13` | |
| "Tax compliance & audit readiness", "24/7 dedicated support" | `src/pages/FamilyOfficesServicePage.tsx:13` | |
| "FirstNet integration"; "Compliance & certification" | `src/pages/CellularDASPublicSafetyServicePage.tsx:11-13` | |
| "Discreet 24/7 technical support"; "white-glove" | `src/pages/LuxuryServicePage.tsx:12-13` | |
| "Transparent billing", "Quarterly business reviews", "Fixed Monthly Fee" | `src/pages/ManagedITServicePage.tsx:13, 40` | |
| "Warranty & support coverage", "Emergency on-site repair" | `src/pages/ITRepairServicePage.tsx:13` | |
| "supports offices across Fort Lauderdale and Broward County from 710 NW 5th Ave"; "on-site visits across Broward County and South Florida"; "A technician will reply within one business day" | `src/pages/ITSupportFortLauderdalePage.tsx:18, 58, 63` | |
| Managed stack logos and names: Microsoft 365, Azure & Entra ID, Google Workspace, Huntress, Cloudflare, NinjaOne, ConnectWise | `src/components/TrustBar.tsx` (deleted 2026-12-21) | owner-confirmed, 2026-10-27: tools the team runs, not partnerships. SentinelOne was removed on 2026-12-20 (owner; section 11), from here and from every page's tool list. On 2026-12-21 the whole homepage carousel ("Partners and commitments" with the "Tools we run" logos, and "Platforms we manage") was removed (section 11); the tool names stay in the managed IT, IT support and local pages' copy. On 2026-12-22 (owner: "remove the other tools from the pages too") the remaining tool lists left every page: no page names a tool the team runs (`stack-names.test.ts`) |
| "Business down? Call us 24/7." "A real technician picks up, day or night."; "texts an on-call technician"; "live SuperOps tickets" | `src/pages/SupportPage.tsx:32-39, 89-90`; `SupportChatCard.tsx:157` | SuperOps is connected (CLAUDE.md 2026-10-23); on-call texting depends on Twilio settings "waiting in Vercel". |
| Legal entity "New Wave IT LLC"; Florida law, Broward County venue; Terms effective August 11, 2026; Privacy and Cookie policies effective October 15, 2026 | `src/pages/TermsAndConditionsPage.tsx:15, 19, 197-237`; `PrivacyPolicyPage.tsx:16`; `CookiePolicyPage.tsx:21` | Legal pages are off-limits for edits; listed as sources only. |
| "career-ready curriculum shaped by working engineers" (CodeNest) | `src/pages/CodeNestPage.tsx:14`, `CodeNestHero.tsx:21` | A separate programme; owner to say whether it is current. |
| Route descriptions: "best MSP Fort Lauderdale" keyword, "Trusted MSP in Fort Lauderdale", "call us 24/7", "Flat-Rate Plans … no hidden fees" | `src/lib/routeMeta.ts:51-67, 135-149` | Meta descriptions only. |
| Guides' industry figures ("$80-150 per user per month", "15-30 minutes", "add 2-3 years", …) | `src/pages/ServiceGuidePage.tsx` | Generic industry numbers, not New Wave claims; unsourced. |
| Unrouted: `ServiceCategoryDetailPage.tsx` ("respond to threats within minutes", "reduce cloud costs by 30-40%"), `SeoLandingPage.tsx`, `QuoteModal.tsx` | not in `App.tsx` routes | Dead code; carries stronger claims than the live pages. |

Not live but present in the repo: the CMS seed
`supabase/migrations/20260409152113_create_site_content_and_admin.sql` still
holds "500+ Clients Served", "99.9% Uptime Guarantee", "15+ Years
Experience", "<1hr Avg Response Time", "CompTIA certified", "since 2009",
"Mon–Fri, 8am–6pm" and the fictional phone. The live `site_content` rows
read on 2026-10-26 no longer carry the first five (removed 2026-10-21); the
hours line and the "since 2009" founding claim survive as `contact.address_sub`
and the schema `foundingDate`.

## 11. Owner-confirmed answers

| Date | Question | Answer |
|---|---|---|
| 2026-10-26 | A1 business and site | New Wave IT, www.newwaveitfl.com |
| 2026-10-26 | Contact number | 561-564-1846 |
| 2026-10-26 | Q2 price list | `pricing_units` is current; drop the SaaS/HaaS/Support tiers (CMS `pricing.tiers`) |
| 2026-10-26 | Q3 hours | Office Mon–Fri 8am–6pm; a 24/7 emergency line |
| 2026-10-26 | Q4 address | 710 NW 5th Ave, Suite 1072 is a staffed office; the Google listing is to be updated to show it (owner's action in the profile; no tool in this session can edit a Business Profile) |
| 2026-10-26 | Q5 founding and size | Founded 2022; 5–10 employees |
| 2026-10-26 | Q6 response times | Drop every response-time promise (no SLA backs them); the pricing subheadline takes the code default |
| 2026-10-27 | Q7 credentials and managers | Keep both: "certified engineers" and the dedicated project manager / account manager claims. No specific certification named; none is added without a document |
| 2026-10-27 | Q8 logos | Microsoft 365, SentinelOne, Huntress, NinjaOne, ConnectWise, Cloudflare are tools the team runs, not partnerships; partners stay Huntress, Microsoft, Cisco |
| 2026-10-27 | `/status` | Make it honest: no real-time, last-checked or uptime figures; each service links to its provider's official status page |
| 2026-11-12 | Service area | "yes we serve miami-dade and palm beach": New Wave IT serves Broward, Miami-Dade and Palm Beach counties |
| 2026-12-20 | Seawall | Seawall is New Wave IT's white-labeled managed security platform, built from two security vendors' products; the page sits under security and lists its features. The vendors are not named on the site or in this public repository (section 12a) |
| 2026-12-20 | Seawall's package | "Feature list is right": every client gets the six groups as the page lists them; the parts left off the page stay off |
| 2026-12-20 | SentinelOne | "remove sentinel one": SentinelOne is off the site: the "Tools we run" logos and the "Platforms we manage" slide (`TrustBar.tsx`), the Cybersecurity page, and the tool lists on the IT support Fort Lauderdale, Boca Raton, managed IT, managed IT Fort Lauderdale and Miami pages. Seawall carries the endpoint protection the site describes |
| 2026-12-21 | Homepage carousel | "Remove this whole carousel": the trust carousel under the hero is gone (its "Partners and commitments" slide with the partner, pricing, local-team and "24/7 Support, Always available" cards and the "Tools we run" logos, and its "Platforms we manage" slide), with its admin editor and logo files. The partner claims stay on `/why-us` and in the pages' copy; the CMS `trustbar` rows stay, unread |
| 2026-12-21 | Legal section | "Update it and publish now": the `/legal` service agreement set (MSA, five service attachments, Schedule of Services, DPA, Service Level Objectives, Schedule of Third-Party Services) is published ahead of the attorney's review; its open review points are in `docs/legal-service-agreements-2026-10-15.md`. "Remove response times": the Service Level Objectives state how each priority is handled and no response or resolution time (Q6 holds) |
| 2026-12-21 | Seawall optional | "have Seawall as an option vs on every endpoint, and have SOC and EDR as optional packages with the cost we used for [the client's] MSA": the homepage's cybersecurity card ("EDR on every endpoint", "Every endpoint monitored…"), the Seawall and Cybersecurity pages, the `/cybersecurity` hub, the four managed IT and IT support pages that list endpoint protection, and `/pricing` (a package table and a question) now present managed EDR and the 24/7 SOC as the optional Seawall package at $40 per endpoint per month (section 5) |
| 2026-12-21 | Huntress off the site | "remove the huntress partner from the page, they dont need to know whats in our stack": the homepage cybersecurity card's "Huntress / partner" stat, the Cybersecurity page's sentence, the partner line and tool list on the IT support Fort Lauderdale and Boca Raton, managed IT, managed IT Fort Lauderdale and Miami pages, the Network page's partner line, the /about and /why-us fallbacks, `llms.txt`'s partners, and the CMS card on /why-us (migration `20261221120000`). Partners stated: Microsoft and Cisco. The other tools named on those pages (Microsoft 365, NinjaOne, ConnectWise, Cloudflare) stay until the owner says otherwise |
| 2026-12-22 | Tools off the site | "remove the other tools from the pages too": the "tools its team runs include Microsoft 365, NinjaOne, ConnectWise and Cloudflare" lines on the managed IT, managed IT Fort Lauderdale and Miami, and IT support Fort Lauderdale and Boca Raton pages, "Microsoft 365 is one of the tools its team runs" on the Cloud Solutions and managed IT Fort Lauderdale FAQs, and "SuperOps" on `/support` (its blurb, description and keywords, and the portal card: "support tickets", "the full client portal"). Microsoft 365 stays where it is a service New Wave IT manages for clients. Kept, as legal disclosures: the Privacy Policy (SuperOps, Cloudflare), the Cookie Policy (Cloudflare, which delivers Pexels' media) and the Schedule of Third-Party Services (SuperOps); the portal's address is still newwave.superops.ai |
| 2026-12-22 | Privacy Policy by role | "remove them from the privacy policy too", then (asked which names) "All stack vendors": the Privacy Policy describes its service providers by role ("our website hosting and database, email delivery, support ticketing, and text-messaging providers"; "our support ticketing system" in the vendor-records line) where it named Supabase, Resend, SuperOps, Twilio and Vercel, and Pexels' video "delivered through its content-delivery network" where it named Cloudflare. Pexels, Google Fonts, Vercel Analytics and Google Analytics stay named (visitors' browsers contact them directly). Effective date December 22, 2026, on the page and the /legal hub. The Cookie Policy and the Schedule of Third-Party Services still name their providers |
| 2026-12-23 | South Florida page | "fix this to list our office location and areas we serve", without saying where there is no office: `/managed-it-services-south-florida` lists the Fort Lauderdale office and the three counties with their cities |
| 2026-12-23 | No "no office" lines anywhere | "remove the no office lines from the other pages too": the Miami, Boca Raton, West Palm Beach, live IT support, IT repair, cloud, network and cybersecurity pages no longer say there is no office in those counties. Each still gives the Fort Lauderdale address and says its county is served from there; the local pages' first question is now "Where is the New Wave IT office that serves …?" (it was "Does New Wave IT have an office in …?" with the answer "No") |
| 2026-12-23 | On-site visits | "yes we do on-site in all three counties": on-site visits are made in Broward, Miami-Dade and Palm Beach counties |
| 2026-12-23 | Huntress off the CMS | "remove the trustbar Huntress row from the CMS too": the "Huntress Partner" item is gone from the CMS `trustbar.items` row (unread since the homepage carousel was removed); its Microsoft, Cisco, flat-rate pricing and local-team items stay (migration `20261223120000`). No CMS row names a tool |
| 2026-12-23 | Homepage hero and the policies | "fix the hero image … an interactive image that depicts security, IT, and support that moves and looks like the groundswell hero image": the homepage's stock video is replaced by an animated drawing (security, IT, support) whose rows reuse the site's service copy. Then "Update the policies": the Cookie and Privacy Policies no longer mention the homepage video; Pexels and its two Cloudflare cookies stay, for the blog's and the SEO landing pages' images. Both policies effective December 23, 2026 |

## 12. The South Florida change (2026-11-12)

What the site states since this change, and the row each statement rests on.

| What | Value | Source | Status |
|---|---|---|---|
| Homepage title | "New Wave IT \| Managed IT Services & Support in South Florida" (2026-12-23, owner: "Change the title too", the brand-first choice, so it is not the South Florida page's title; before that "Managed IT Services & IT Support in Fort Lauderdale \| New Wave IT", and before that "New Wave IT — 24/7 Managed IT, Cybersecurity & Cloud in Fort Lauderdale") | `index.html` (`<title>`, `og:title`, `twitter:title`); `HOME_PAGE_META` in `src/lib/routeMeta.ts` | source-backed: the services (section 4) and the counties served, South Florida (section 4, owner-confirmed); the office's city is no longer in it. "24/7" left the title: the owner confirmed a 24/7 emergency line, not 24/7 service |
| Homepage description | "New Wave IT is a South Florida managed IT services and IT support company serving Broward, Miami-Dade and Palm Beach counties, with published monthly rates." (2026-12-23, owner: "remove fort lauderdale from the search description too"; before that "New Wave IT is a Fort Lauderdale managed IT services and IT support company serving Broward, Miami-Dade and Palm Beach counties, with published monthly rates.", and before that "Fort Lauderdale's trusted managed IT services partner. 24/7 support, …") | `index.html` (`description`, `og:description`, `twitter:description`); `DEFAULT_DESCRIPTION` in `src/lib/pageMeta.ts`, which is also the description of any page that sets none of its own (the `/service/` and `/threat/` detail pages, a blog post without an excerpt, the admin and GroundSwell portal screens) | each part has a row: what it is (section 1), the counties it serves, which are South Florida (section 4, owner-confirmed), the published rates (section 5); the office's city is no longer in it (the title and the entity graph still name it) |
| Entity graph description | "New Wave IT is a managed IT services provider with an office in Fort Lauderdale, Florida. It provides managed IT services, IT support, cybersecurity, cloud and network services to businesses in Broward, Miami-Dade and Palm Beach counties." | `index.html` JSON-LD: the `description` of `#business`, `#organization` and `#website`; `llms.txt` opens with the Organization's | as the row above. The earlier texts said "trusted" and "24/7 IT support" |
| Miami page | `/managed-it-services-miami`, "Managed IT Services & IT Support in Miami, FL" | `src/pages/ManagedITMiamiPage.tsx`; `IT_PAGE_META` in `src/lib/routeMeta.ts` | Miami-Dade County is served (section 4); the page says the office is in Fort Lauderdale (and, since 2026-12-23, nothing about where there is none) |
| Boca Raton page | `/it-support-boca-raton`, "IT Support & Managed IT Services in Boca Raton, FL" | `src/pages/ITSupportBocaRatonPage.tsx`; `IT_PAGE_META` | Palm Beach County is served (section 4); the page says the office is in Fort Lauderdale and names none in Boca Raton |
| West Palm Beach page | `/managed-it-services-west-palm-beach`, "Managed IT Services & IT Support in West Palm Beach" | `src/pages/ManagedITWestPalmBeachPage.tsx`; `IT_PAGE_META` | Palm Beach County is served (section 4); the page says the office is in Fort Lauderdale and names none in West Palm Beach |
| Service-area hub | `/managed-it-services-south-florida`, "Managed IT Services & IT Support in South Florida" (was "Managed IT Services in South Florida — Areas We Serve" until 2026-12-23) | `src/pages/SouthFloridaServiceAreasPage.tsx`; `IT_PAGE_META` | the three counties and their cities (section 4); the one office (section 2) |
| Links to the local pages | "Areas we serve" on the homepage and `/services`: "New Wave IT works with businesses across Broward, Miami-Dade and Palm Beach counties from its office at 710 NW 5th Ave in Fort Lauderdale."; a "Service areas" list in the footer; the blog generator may link the six local pages and ends each post with a link to the hub | `src/components/AreasWeServe.tsx`, `src/components/Footer.tsx`, `api/_lib/blogQuality.ts` | the counties (section 4), the address (section 2) |

## 12a. Seawall (2026-12-20)

`/service-category/cybersecurity/seawall` (`src/pages/SeawallPage.tsx`).
Seawall is white-labeled: the owner named the two products it is built from
on 2026-12-20, and they are kept off the site and out of this repository,
which is public. Ask the owner for them before checking a feature. Each
feature below is listed on one of the two products' own product pages, read
on 2026-12-20.

| What | Value | Source | Status |
|---|---|---|---|
| What Seawall is | "New Wave IT's managed security platform" | owner, 2026-12-20 | owner-confirmed |
| Endpoint protection | managed EDR on Windows, macOS and Linux; next-generation antivirus; malicious process behavior; persistent footholds; ransomware canaries; lateral movement; real-time attack disruption | the products' pages, 2026-12-20 | vendor-backed; owner-confirmed for every client, 2026-12-20 |
| 24/7 detection and response | a security operations center around the clock; alerts reviewed by an analyst before they reach the client; containment and removal of the foothold; threat hunting; plain-English reports; accounts and cloud services as well as devices | the products' pages, 2026-12-20 | vendor-backed; owner-confirmed for every client, 2026-12-20. This "24/7" is the platform's security operations center, not New Wave IT's help desk (question 2 in section 13 stands) |
| Secure access | zero trust network access; conditional and location-based access; secure web gateway and web filtering; secure DNS; cloud firewall with SSL inspection; no traditional VPN | the products' pages, 2026-12-20 | vendor-backed; owner-confirmed for every client, 2026-12-20 |
| Monitoring and exposure | managed cloud SIEM; anomaly detection and forensic visibility; log retention; exposed ports; unsecured credentials on computers | the products' pages, 2026-12-20 | vendor-backed; owner-confirmed for every client, 2026-12-20 |
| Automated response, compliance | response playbooks with tracking; compliance dashboards and reports, framework and policy documentation, assessments | the products' pages, 2026-12-20 | vendor-backed; owner-confirmed for every client, 2026-12-20. The page keeps the site's rule that an IT provider does not certify compliance |
| Price | optional: $40 per endpoint per month, added to a managed IT plan; the plan's monitoring, patching and support include neither managed EDR nor the 24/7 SOC (was "no published price; a written quote after a security assessment" until 2026-12-21) | section 5 (`SEAWALL_RATE`) | owner-confirmed, 2026-12-21. Not stated on the site: the agreement's all-endpoints rule ("partial enrollment is not available") and its 5% yearly increase; ask the owner before adding either |

Left off the page (the owner confirmed the list as it stands on 2026-12-20;
add a part only on the owner's word): identity
threat detection for Microsoft 365 and Google Workspace, Microsoft 365
posture management, security awareness training, managed Microsoft Defender,
office-network microsegmentation and static IP addresses.

## 13. Open owner questions

Not answered as of 2026-11-12. Until an answer is recorded in section 11,
new copy says only what the rows above allow.

1. **On-site visits**: answered 2026-12-23, yes in all three counties
   (section 11).
2. **"24/7"**: what does "24/7" cover beyond the emergency line (monitoring,
   the help desk)? Only the 24/7 emergency line is owner-confirmed (section
   3). Lines already on the site stand (sections 3 and 10); new copy attaches
   "24/7" to the emergency line alone.
3. **Contract term**: what is the term behind "no long-term contract"
   (section 5): a minimum term, a notice period, what replaces a contract?
   New copy uses the phrase "no long-term contract" and states no term.
4. **Social profiles**: which profiles are New Wave IT's own (section 7)?
   The LinkedIn URL is out of `sameAs`; the Facebook URL stays, unconfirmed;
   Instagram, YouTube, Yelp and X have no URL on record.
5. **The $38 Office 365 rate**: is "Office 365 - Licensing and Email" charged
   per account, like the $32 "Licensing Only" row? The price list gives the
   $38 row no description, and the copy takes it to be counted the same way.
