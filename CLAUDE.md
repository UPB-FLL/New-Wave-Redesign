# New Wave IT Redesign Project

## Recent Changes

### Service pages: text beside its rows is centred on them (2027-01-02)

Owner's ask, from a picture of "Incident response & forensics" on the
Cybersecurity page (after the cut below, a four-line paragraph at the top of
a taller list of rows): "center the sections i.e this as an example". In
`ServiceCategoryPage`, a section that sets its text beside its rows now puts
its title in the text's column and centres the two columns on each other
(`lg:items-center`), so a short text is not left at the top of a tall list,
nor the rows at the top of a long text. Below `lg` the stack is as it was
(title, text, rows), and the reading order is unchanged.

- **Where**: the sections that have both a body and rows, two today, both on
  `/service-category/cybersecurity` ("Attack surface management", "Incident
  response & forensics"); a page that adds one gets it.
- **Measured** (a browser at 1536, 1280, 1024 and 390px): "Incident
  response" 579 to 506px tall; "Attack surface" 878 to 870 (at 1024, where
  its title wraps in the narrower column, 910 to 943); phones unchanged; no
  overflow. One built page changed; its visible text and head are identical,
  and `llms.txt` and `llms-full.txt` did not move.
- **Not done**: the other reading of the ask, a title and text centred above
  the rows, was shown to the owner as a mock-up and not built; sections with
  text only or rows only are left-aligned as before; "Those points" stacks in
  one column in the text column (`data-narrow`), which is what makes that
  section's text taller than its rows.
- **Test**: the "centres the text and the rows" case in
  `ServiceCategoryPage.test.tsx` (fails on the template before).

### Service and city pages: each fact once ("Balanced") (2027-01-02)

Owner's asks: "Cut the repeated facts so the pages get shorter", then
"Balanced" from three depths (Balanced: a question goes only when a section
already answers it under its own heading, and every other answer is one or
two sentences; Deepest cut: every question whose facts are already on the
page; Keep every question: trim the sections only). The twelve pages of
Option A, below. Copy only: no component, style, heading, title or
description changed, and nothing on the division side (its 21 built pages
are byte-identical).

- **Rule**: a fact has one place on a page. What a service includes is its
  feature rows, so an overview's points, a second overview Brief and a "What
  is included?" question that restated them are gone (the highlights card
  stays: a summary by design). The office, counties, hours and partners are
  the company's fact rows. The rates are the rate list: no other block names
  a rate (cloud's two licensing rates and network's monitoring rate, on
  pages without a list, are in their cost answer alone). A note under a rate
  list that repeated the getting-started steps is gone; the list's own link
  leads to `/pricing`.
- **Questions**: 77 to 49, in the page and so in its FAQPage node. Removed
  where a section's heading asks the same thing: the cost question (managed
  IT, and its Fort Lauderdale and Miami pages), per user or per device (the
  Fort Lauderdale and Boca Raton IT support pages), "What is Seawall?", what
  is included, the office, the cities, on-site visits, repair or replace, and
  what an MSP is where the overview says it. The rest are kept and shortened (areas,
  hours, the contract, getting started, definitions, comparisons). The Miami
  page keeps 2 of 7; the core service pages keep 3 to 6.
- **Kept when the block that held it went**: "New Wave IT is a managed
  service provider based in South Florida" (managed IT, in the overview's
  note), the dedicated project manager (cloud, in its rows), the three
  network layers, an MSP's definition (cybersecurity), "flat" pricing (Miami,
  West Palm Beach), recovery planning and "further north" (Boca Raton). A
  check of every word that vanished from a page found the last four.
- **Seawall's price on the Cybersecurity page** is in the cost answer alone
  (the words `SeawallPage.test.tsx` reads), not in the overview and the
  related link as well.
- **Dropped**: "Is available 24/7 by phone, email, chat and on-site" (an
  overview point on live IT support). The Phone row still says "Call 24/7"
  and the fact rows the 24/7 emergency line; what 24/7 covers is an open
  question in the fact sheet, section 13.
- **Measured** (the twelve built pages, against main): words 12,911 to 9,978
  (23% fewer); a median 8.8 to 7.0 screens on a desktop and 14.8 to 12.4 on
  a phone (a browser at 1280 and 390px; no overflow, no text under 12px, no
  clipped label), shorter than before Option A (7.6 and 13.4); the address
  once a page (2 or 3 times before); no number, price, name, email or phone
  gone from any page. Thirteen built files changed (the twelve and
  `llms-full.txt`, 31,744 to 28,548 words); no head, H1 or H2 moved;
  `llms.txt`, the sitemap and robots are identical.
- **Not done**: on the city pages the highlights card still lists the office,
  the hours and the emergency line beside the fact rows; the related links
  and the closing band are as they were; the pages outside the twelve.
- **Tests**: the "SCANNABLE" rule in `it-page-layout.test.tsx` gains: no
  question repeats a section heading, no answer over 60 words (the rate list
  aside), the address at most once, a published rate named only in the rate
  list (or once where a page has none), no "All six rates are under". Its
  floor is two questions a page (it was four). All twelve pages fail it on
  the copy before.

### Service and city pages: a sentence that answers, then points, facts and a rate list ("Option A") (2027-01-01)

Owner's asks, from a screenshot of the six rates in one sentence: "these all
seem to wordy still", "there is no way that is how a site development and
visual design engineer would setup the pages", then "Build option A" from the
mockups (A: the same facts set as a lead line with points, facts and a rate
list; B: one line with the rest on a tap; C: cut to a line and a link). Twelve
pages changed: the six core service pages, Seawall and the five city pages.
Nothing on the division side changed (its 21 built pages are byte-identical).

- **Brief** (`src/lib/brief.ts`, drawn by `components/brand/Brief.tsx`): one
  answer in parts: `lead` (the sentence that answers), `rates` (the rate
  list), `points` with an optional `pointsTitle` (`steps` numbers them),
  `facts` (label and value rows) and a closing `note`. `details`,
  `overviewBody` and a section `body` take a paragraph or a Brief (`Copy`); a
  page that passes strings renders as before. `faq(question, brief)` builds a
  `FaqItem` whose `answer` is `briefText(brief)`, so the FAQPage node states
  the parts the page shows. Styles: `.nw-lead`, `.nw-points`, `.nw-facts`,
  `.nw-rates`, `.nw-note` (`index.css`); an answer's parts are smaller
  (`.nw-brief-answer`), and the blocks after an overview's first open at text
  size (`.nw-brief-follow`).
- **Rate list** (`RateList`, rows from `rateRows()` in `publishedRates.ts`):
  the six published rates, the figure then its unit, each row reading as
  `ratesSentence()` states it, with `RATE_UNIT_NOTE` and a link to
  `/pricing#estimate`. Once a page: in the pricing section where there is one
  (full width, two columns), else in the cost answer; a later cost answer
  named two rates and pointed to the list (until 2027-01-02, above). The five city pages' three price
  cards under it restated four of the six rates and are gone.
- **Company facts** (`src/lib/companyFacts.ts`: `COMPANY_FACTS`,
  `OFFICE_ADDRESS`, `COUNTIES_SERVED`): founded, team, office, counties,
  hours, partners, as six rows in place of the paragraph most pages carried.
  Live IT support, cybersecurity and IT repair gain the Team and Partner
  rows, and Boca Raton names Miami-Dade through the Serves row; cloud,
  network and West Palm Beach write their own rows (their paragraphs held
  less).
- **`/pricing`**: the sentence of six rates sat directly above the table of
  the same six; the line under the question is `RATES_NOTE` alone now. Its
  questions are unchanged (a test there still asks for 40 to 90 words each).
- **`llms-full.txt`**: a fact row is one line ("- Hours: Monday to Friday,
  8am to 6pm"; `llmsTxt.ts` reads rows marked `data-fact`, so every other
  description list on the site reads as before).
- **Dropped on purpose**: "Miami-Dade and Palm Beach counties have no New
  Wave IT office" (managed IT; the owner's rule of 2026-12-23), "and it is
  one of the tools the New Wave IT team runs" (cloud; the rule of
  2026-12-22), and on the Fort Lauderdale pages the two sentences that said
  the other page describes the other service (their related links say it).
- **Measured** (the twelve built pages, against the build before): paragraphs
  of 45 words or more 102 to 0; sentences of 30 words or more 61 to 4; the
  longest paragraph 143 words to 40. Words fell 12% only (14,742 to 12,911):
  every fact was kept, so labels took about what connecting words gave back.
  The mockups' "about half" did not hold; cutting further means dropping
  facts, which is the owner's call. The pages are taller, since a list
  takes more room than a paragraph: a median 7.6 to 8.8 screens on a
  desktop and 13.4 to 14.8 on a phone (a browser at 1280 and 390px, no
  overflow, no text under 12px, no clipped label). Headings are the same
  but for the fifteen price-card titles; no title, description or canonical
  moved; each page's FAQPage text follows its answers; `llms.txt` is
  identical and `llms-full.txt` follows the pages (33,151 to 31,744 words).
- **Not done**: the South Florida page, the six guides, the industry pages,
  `/cybersecurity`, `/about` and `/why-us` keep their paragraphs (none was in
  the twelve); `/pricing`'s answers.
- **Rewriting**: five parallel workers rewrote eleven of the pages from one
  brief and the managed IT page as the worked example; every rewritten block
  was read against its original afterwards.
- **Tests**: `Brief.test.tsx` (the text equals the parts, the rate list's
  rows, the company facts, an answer in parts); the "SCANNABLE" rule in
  `it-page-layout.test.tsx` (no paragraph of 45 words, every answer a Brief,
  one rate list at most, no sentence of rates, no price cards); the fact-row
  case in `llmsTxt.test.ts`; the `/pricing` cases in `PublishedRates.test.tsx`,
  `PricingPage.test.tsx` and `PricingPage.prerender.test.tsx`.

### Groundswell: a partner's daily run limit, kept in the database, set by staff (2027-01-01)

What was left of PR #129 (October: "partners run audits themselves"). Main
already lets partners start runs, a phase at a time, from the customer
workspace, so #129's own route, run panel and `start_audit` are gone; its
spending cap is what main lacked. Main's 20 a day was counted in a server
instance's memory: it started over with every instance and was the same for
everyone.

- **Limit** (`api/_lib/groundswell/runLimit.ts`, `claimPartnerRun`): one count
  for adding a customer, queueing an audit and starting a phase, over any 24
  hours. Claimed right before queueing and released when nothing was queued.
  Phases the engine queues by itself and runs staff start do not count. A
  count that cannot be read starts nothing (503). The refusal says when the
  next run frees up.
- **Number**: `DEFAULT_DAILY_RUNS` (20, as before; #129 proposed 3) unless
  `groundswell_partners.daily_run_limit` says otherwise (0 to 50; 0 stops new
  runs). Staff set it per partner at `/groundswell/admin/partners` ("Runs a
  day"; PATCH `action: 'limits'`).
- **Migration** `20270101120000`: the column, `groundswell_partner_runs` (RLS
  on, no policies) and `claim_partner_run` (one partner at a time, service role
  only). Additive: until it is applied the in-memory 20 stays and saving a limit
  answers 503. Run on a local Postgres 16: ten claims at once against a limit
  of 3 grant three.
- **Tests**: `groundswell-run-limit.test.ts`, the limit case in
  `GroundswellAdmin.test.tsx`. `fakeSupabase` takes `functions` for `rpc`.

### The rest of the pages: the picture, the strip, one phone bar for every selling page (2027-01-01)

Owner's word on the service-page rework below: "merge then continue". The
same pieces now go onto the pages that were left, and the phone bar moves
from the template into the app. Nothing on the division side changed (its 21
built pages are byte-identical), no sentence of copy was removed, and no
head, JSON-LD, `llms.txt`, `llms-full.txt` or sitemap changed.

- **Picture in the header** (`ServiceScene` through `PageHeader aside`), each
  naming three of the page's own parts: `/cybersecurity` (its first three
  services; the list moved to `cybersecurity/cybersecurityServices.ts`), the
  six guides (their three sections, whose `icon` is a Lucide component now,
  not an element), the South Florida page (its first three services) and
  `/services` (its first three cards, named in `ServicesPage.tsx`: a CMS edit
  to a card's title would not reach the picture).
- **Strip** (`CtaStrip`, whose sentence is its default now): after the
  threats on `/cybersecurity`, after the overview on each guide, after the
  services on the South Florida page. Each carries its page's header button
  in the same words.
- **Phone bar** (`PhoneBar`, drawn once by `App.tsx`'s `SitePhoneBar` after
  the routes, keyed by the page): on every page `showsPhoneBar`
  (`src/lib/phoneBarPaths.ts`) names: the homepage, `/services`, `/why-us`,
  `/about`, `/pricing`, `/cybersecurity`, the service, city and guide pages
  and the CMS detail pages. Not on `/contact`, `/support`, `/status`, the
  blog, the policies and legal documents, `/codenest`, or anything of the
  division, Groundswell or the admin. Without a label of its own it reads
  the page's header (or hero) button as it appears, so it says what that
  button says (a CMS label included) and goes where it goes; the template no
  longer draws one.
- **`/pricing`**: its header had no button and the first call to action was
  2.2 screens down. It has "Build your estimate" (to `#estimate`, the
  builder's section) and "Request an assessment".
- **`/why-us` and `/about`**: the phone bar only; they are three screens long.
- **Measured** (a browser at 390 and 1280px, against the build before): of
  the 34 pages that are not legal documents, 25 open with a moving picture
  (16 before this part, 1 before the rework); the longest run between calls
  to action on `/cybersecurity` falls from 5.2 to 2.7 screens on a desktop
  and 8.4 to 4.9 on a phone counting the page's own buttons, the South
  Florida page's from 4.6 to 3.2, the guides' from 3.9 to 3.1; `/pricing`'s
  first call to action moves from 2.2 screens down to the header. Ten built
  pages changed; the only words added outside a picture or a strip are
  `/pricing`'s two buttons.
- **One wording a page** (owner, same day: "Match the wording"): the closing
  band said "Request an assessment" on eleven service pages whose other
  buttons said something else ("Contact support" on live IT support), and
  "Schedule an assessment" on `/cybersecurity`. `ServiceCategoryPage`'s band
  takes the header's label now and `ctaLabel` is gone (a page sets
  `assessmentLabel` alone); `/cybersecurity`'s header, strip and band share
  `CYBERSECURITY_ACTION`. Twelve built pages change, by that one button
  each. The homepage's hero and Why Us buttons are two CMS labels
  (production: "Get a Free Assessment" and "Schedule a Free Assessment");
  owner, same day: "Align homepage buttons": `whyus.cta_label` takes the
  hero's words (migration `20270101130000`, guarded on the md5 of the
  snapshot in `docs/geo/evidence/2027-01-01/`, restore in
  `supabase/rollbacks/`; applied by hand just before the merge), and so does
  `WHYUS_DEFAULT_CTA`. It is also `/why-us`'s header button. They stay two
  rows: an admin edit to one is not checked against the other, and the
  hero's code fallback is still "Request an assessment". Tests: the "button
  label" cases in `WhyUs.test.tsx`; every IT route's buttons to `/contact` say what
  its header button says (`it-page-layout.test.tsx`, the homepage left
  out), two cases in `ServiceCategoryPage.test.tsx`, one in
  `design-floor.test.ts`.
- **Not done**: `/why-us` and `/about` have no picture; West Palm Beach
  still has none; a "from $X" line beside a button and jump links on the
  longest pages are the owner's call; the blog has no bar.
- **Tests**: the picture, strip and pricing cases in
  `it-page-layout.test.tsx` (each picture's names are headings or links on
  its own page; each strip repeats the header button's words and target),
  `phoneBarPaths.test.ts`, the "without a label of its own" cases in
  `PhoneBar.test.tsx`, and the app's one bar in `design-floor.test.ts`.

### Service pages: a moving picture, a steady call to action, the empty half filled (2027-01-01)

Owner's ask: "The cybersecurity page and other pages have a ton of text, and
no moving images or true design engineering to draw the eyes and engage
customers with a CTA. Review all pages, use design skill and search for
public skills and git repos … Don't just use design and not explore better
repo skills or plugins." This is the first part: the shared service-page
template (`ServiceCategoryPage`, 16 pages, the one the menu's "Cybersecurity"
opens). Every other page is as it was; nothing on the division side changed
(its 21 built pages are byte-identical), and no sentence of copy was removed.

- **Skills read** (as data: cloned read-only, nothing of theirs installed or
  run): beyond the five of the design audit, `emilkowalski/skills`,
  `thinhledev/human-design`, `coreyhaines31/marketingskills`,
  `jakubkrehel/make-interfaces-feel-better`,
  `kylezantos/design-motion-principles`, `LottieFiles/motion-design-skill`
  and `ibelick/ui-skills`, and the `design:design-critique` skill. Most use
  here: human-design (the only one written for a static, search-indexed
  page: nothing in the first screen starts hidden, one scene a page, motion
  inside the picture) and emilkowalski (exact curves and durations) for
  motion; marketingskills (one action repeated at decision points, a phone
  bar for a local service) and taste-skill for page flow. ui-skills' clone
  holds links, not rules. Plugins seen in the catalogue and not installed:
  Human Design, UI Motion Kit, Website Design, Vibrant Design, Postclick.
- **Measured first** (34 non-legal pages, a browser at 390 and 1280px): one
  page had anything moving (the homepage); 50 bands were 120 words or more
  with no picture; the 16 template pages ran a median 5.9 screens (9.4 on a
  phone) between calls to action, `/managed-it-services-miami` 12.1.
- **Picture** (`brand/ServiceScene.tsx`, `serviceScene.css`): in the header
  (`PageHeader aside`), the page's icon sends packets down a current to three
  parts, named by the page's first three features (or the first section's
  that lists three; never a list of prices, so West Palm Beach has none),
  and the light moves from part to part every `CYCLE_MS`; pointing at a part
  holds it. Still on the build render, the first browser render and under
  reduced motion; paused off screen; `aria-hidden` (the page states the same
  names below as headings). Phones show the drawing without the names.
- **Calls to action**: the highlights card keeps to its own height, follows
  the overview (`lg:sticky`) and holds the page's action and the phone
  number; `brand/CtaStrip.tsx` repeats the action once after the features
  (an aside without a heading; a light runs along its top edge every six
  seconds); the questions get the action beside them from lg
  (`FaqSection aside`); `brand/PhoneBar.tsx` fixes Call and the action to
  the bottom of a phone's screen while no other primary button, form or the
  footer is on screen (drawn in the browser only, `lg:hidden`). Every one
  uses the page's own action label. The words added: "See how this would
  work for your business.", "Have a question that is not here?", "Ask the
  team that would do the work."
- **Layout**: a section with paragraphs and rows sets them side by side from
  lg (the rows stacked), where the paragraphs' other half was empty.
  Answers stay in the open (no accordion: the decision of 2026-11-12).
- **Buttons**: `.btn-primary` and `.btn-ghost-dark` press in (scale 0.97,
  160ms), outside `.nwse-root`.
- **`data-nosnippet`**: the strip, the card's action row and the block beside
  the questions carry it, and `llmsTxt.ts` drops an element that does, so
  `llms.txt` and `llms-full.txt` are unchanged and a search snippet is not a
  call to action.
- **Measured after** (the 16 pages, against the build before): pages with a
  moving picture 1 to 16; median longest run between calls to action 5.9 to
  2.1 screens on a desktop and 9.4 to 6.3 on a phone counting the page's own
  buttons only (the phone bar covers the rest); desktop length the same
  (6.6 to 6.4 screens), phone pages about a screen longer; no head, JSON-LD,
  `llms.txt`, `llms-full.txt` or sitemap changed.
- **Not done** (the rest of the owner's ask, in order): `/cybersecurity`,
  `/services`, `/why-us`, `/about`, `/pricing`, the guides and the South
  Florida page take the same pieces next; a "from $X" line beside a button
  (which price on which page is the owner's call); a row of jump links on
  the longest pages; the legal pages are documents and stay.
- **Tests**: `ServiceScene.test.tsx`, `CtaStrip.test.tsx`,
  `PhoneBar.test.tsx`, the "page flow" cases in
  `ServiceCategoryPage.test.tsx`, the aside case in `FaqSection.test.tsx`,
  the `data-nosnippet` case in `llmsTxt.test.ts`, three cases in
  `design-floor.test.ts` (motion gated on `data-motion` and `data-visible`,
  press feedback, the nosnippet marks), and one moving picture a page at
  most in `it-page-layout.test.tsx`.

### No arrow after link or button text ("Option A") (2027-01-01)

Owner's asks: "Yes give mockups" (the design audit's second style item: an
arrow after link and button text, 186 of them on 30 pages, up to 16 on one),
then "Option A" from the mockups (A: no arrows, text links underlined; B: a
lone "see all" link keeps its arrow). Buttons are plain now and a text link
is underlined. Nothing on the division side changed (its 21 built pages are
byte-identical).

- **Removed**: every `ArrowRight` after a label in `src/components` and
  `src/pages` (36 in 24 files): the primary buttons (page headers, `CtaBand`,
  the hero, Why Us, the cybersecurity hero and closing band, the detail
  pages, `/codenest`), the text links (`RelatedLinks`, `AreasWeServe`, "See
  all IT services", the Seawall link on `/pricing`, "Read guide" on `/blog`,
  the South Florida page's links), the homepage service cards' link line and
  industry cards, the 404 page's tiles, and the Services menu (the division
  row, "View all services", and the phone sheet). `CybersecurityServices`'
  linked row loses its `ArrowUpRight`.
- **Kept**: the hero picture's three rows (`HeroScene.tsx`, `ArrowUpRight`),
  the only arrows left on the site; the breadcrumb's chevron, which sits
  between links, not after one.
- **`.nw-link`** (`index.css`): underline, 2px, 4px offset, in the link's own
  colour: Tide Blue on a light band (4.8:1 on white) and Signal Cyan on a
  dark one (8.1:1 on Current Navy). The mockup drew the line Signal Cyan on
  white, which measures 2.08:1, so it was not used there. A text link that
  lost its arrow carries it, and so do the links that share those styles
  (`AreasWeServe`'s "Also see" sentence; the South Florida page's directions,
  phone and email). The page's `ArrowLink` is `TextLink`.
- **Measured** (48 pages, a browser at 390 and 1280px, against a build of
  main): arrows in links and buttons 186 to 3 (the hero picture), pages with
  any 30 to 1; no desktop page changed height (`/` and `/services` are 23px
  shorter on a phone); visible text, every link's target, every heading,
  head and JSON-LD, `llms.txt`, `llms-full.txt` and the sitemap the same.
- **The South Florida page's six service links** (owner, same day: "Yes"):
  their underline was Signal Cyan under navy text (1.98:1 on Cloud White);
  they carry `nw-link` now, so the line is navy like the text (16.1:1) and
  turns Tide Blue with it on hover. Only that page's HTML changed (six
  class attributes).
- **Not changed** (parked): the policy and legal pages' in-text links keep a
  Signal Cyan line under Tide Blue text (`LEGAL_LINK_CLASS` and four
  `LINK_CLASS` copies). `design-floor.test.ts` lists those five files and
  fails on a cyan underline anywhere else.
- **Tests**: `design-floor.test.ts` (no `ArrowRight` in the source,
  `ArrowUpRight` only in the hero picture, no typed arrow; the underline's
  rule and its contrast on each ground; where `nw-link` is used);
  `it-page-layout.test.tsx` fails any IT route with an arrow icon inside a
  link or button; `RelatedLinks.test.tsx`; the new `BlogPage.test.tsx`; the
  Seawall link in `PricingPage.test.tsx`; the pin in
  `ServiceCategoryPage.prerender.test.tsx`; the six links in
  `SouthFloridaServiceAreasPage.prerender.test.tsx`.

### Card grids are ledger rows ("Option a") (2027-01-01)

Owner's asks: "Mock up the card grids" (the design audit's first style item:
63 groups of repeated boxed cards on 32 pages, 45 with an icon tile above each
heading, 38 three across), then "Option a" from the mockups of the current
look, A (ledger rows) and B (rule columns). A group of repeated cards is a
ledger now: rows under hairlines, no box, fill, radius or icon tile. Nothing
on the division side changed (its 21 built pages are byte-identical), and the
homepage is byte-identical too.

- **Component** `src/components/brand/Ledger.tsx`: `Ledger` (`as` div | ul |
  ol, `columns` 1 | 2, `tone` light | dark) and `LedgerRow` (`icon`, a small
  line icon beside the name; `step`, shown as 01, 02, … for steps taken in
  order; `meta`, a short label; `description`; children under it; `layout`
  `wide`, the name on the left and the text on the right from md, or
  `stacked` for a narrow column). Styles: `.nw-ledger`, `.nw-ledger-dark`,
  `.nw-ledger-row` (`index.css`; the line is Current Navy at 14%, so it shows
  on white and on Cloud White).
- **Where**: the shared feature groups of `ServiceCategoryPage` (`CardGrid`;
  the service, city and industry pages); `/why-us` (`WhyUs` on a light band:
  the six reasons as stacked rows, each with its own icon, and "How it works"
  as numbered rows); the guides (key benefits; the questions are rows, still
  `<details>`); `/cybersecurity` (services, the threats in two columns of
  rows, the four phases numbered, the compliance frameworks on the navy
  band); `/about` (approach, and "Why choose us", which loses its navy
  left-striped blocks); the South Florida page's six services.
- **Kept as boxes**: the homepage (`WhyUs` on a dark band keeps its
  `.nw-panel-dark` panels, the owner's ask of 2026-12-26, and the service
  bento), `/services`' bento, the contact block's ways to reach us (shared
  with the division), `/support`, `/pricing`, `/codenest`, the overview's
  "Service highlights" aside and the navy callouts.
- **A label's place**: a step's timing reads before its name ("Week 1",
  then "Security Assessment"); any other label (a threat's risk level) after
  it, so `llms-full.txt` files it under its own heading (it sat under the
  previous threat's). That block is the only change in `llms-full.txt`.
- **Measured** (48 pages, a browser at 390 and 1280px, against a build of
  main): card groups 63 to 11 (the 11 are the ones kept), pages with a group
  32 to 8, boxed cards 332 to 113, side stripes 6 to 3; every heading's level
  and text the same; no head, JSON-LD, `llms.txt` or sitemap moved; 26 pages
  changed. Desktop pages are a median 168px taller (`/cybersecurity` 993px),
  phone pages a median 503px shorter (`/cybersecurity` 1,082px).
- **Tests**: `src/components/brand/Ledger.test.tsx`; the "rows" cases in
  `WhyUs.test.tsx` (light rows, the homepage's panels kept) and the "feature
  groups" cases in `ServiceCategoryPage.test.tsx`; `it-page-layout.test.tsx`
  fails any IT route that shows a group of three or more boxed siblings
  (`boxedCardGroups`; `/codenest` and the contact block are the exceptions).

### Design audit: the nine findings fixed (2026-12-31)

Owner's asks: "Then run these site wide" (a screenshot naming five design
skills: UI UX Pro Max, Taste, Impeccable, Hallmark, frontend-design), then
"Fix and do all recommendations". The skills were read and run as audits
over the 48 New Wave IT pages, measured in a browser at 390, 1280 and 1440px
(their installers, hooks and binaries were never run; only Hallmark's static
linter, which uses Node built-ins alone). The two defects and seven polish
items were fixed. Nothing on the division side changed: its 21 built pages
are byte-identical, and no page's head, JSON-LD, `llms.txt` or sitemap moved.

- **Service cards on /services** (`Services.tsx`): the see-through cards sat
  on a white band and washed out to grey (11 texts under 4.5:1).
  `serviceCardGround(tone)` lays the same tint over Current Navy on a light
  band, so the card is the homepage's on any ground; all 11 pass.
- **Floating quick-nav** (`FloatingNav.tsx`, `App.tsx`): from 1024px to about
  1390px its buttons sat on the copy's left edge and hid focused links. It
  shows from 1440px only (`min-[1440px]:flex`), where the gutter beside the
  1280px column is free; narrower, the fixed top menu carries the same
  links. `SiteQuickNav` renders it after the routes, so it is no longer the
  first tab stop (`SiteBackground` keeps the wave art before them).
- **Skip link** (`Navbar.tsx`): "Skip to main content", first in the tab
  order and shown only while focused, lands on `#main-content`, an empty
  focusable div after the menu. The navbar returns a fragment now.
- **Line length**: `.nw-measure` (`index.css`, 60ch, about 78 characters a
  line) holds service page section bodies, FAQ answers and the guides'
  text; `.legal-document p, li` take the same width, their tables and
  headings keeping the column. Was 89 to 101 characters on 102 paragraphs.
- **Page titles**: `PageHeader`'s H1 is `text-balance` (8 titles left one
  word on its own line).
- **Motion**: the Services band no longer fades in on scroll (headings,
  cards, industry cards are plain elements; the hero's picture is the one
  moving part). `FadeIn` itself and its uses in `Contact` and `SupportPage`
  are unchanged (`Contact` is shared with the division).
- **Small things**: no `transition-all` in `src/components` or `src/pages`;
  no text under 12px (the hero panel's eyebrow, the cards' two diagram
  labels, the chat's timestamp); the hero's height is `82svh`, not `82vh`.
- **Phone tap targets**: the menu button is 44px (`p-2.5`), the footer's
  social icons 44px, and every footer link and contact row a 44px target
  below `sm` (`min-h-[44px] min-w-[44px]`, the list gaps closing to keep the
  rhythm); from `sm` up the footer is as before. The footer is about 270px
  taller on a phone.
- **Icons**: every decorative Lucide icon on the IT pages is `aria-hidden`
  (0 unmarked at 390, 1280 and 1440px; 122 before by the same count).
- **Left for the owner's call** (style, not defects): card grids, arrows
  after link text, caps labels, the hero's three stats, uniform section
  spacing, colour literals in `heroScene.css`, eight nav items. Left as
  found: form inputs are 42px tall (the form is shared with the division);
  breadcrumb and in-text links are text-sized.
- **Tests**: `src/test/design-floor.test.ts` (the source: no
  `transition-all`, nothing under 12px, `svh`, the measure, balanced titles,
  the quick-nav after the routes), `src/components/Navbar.test.tsx`, the
  "service cards" cases in `homeTheme.test.tsx` (the ground on both bands,
  contrast, nothing waiting for a scroll, icons), the tap-target and icon
  cases in `Footer.test.tsx`, the measure in `FaqSection.test.tsx`, and the
  floating menu's breakpoint in `SharedBrandSurfaces.test.tsx`.

### Site wide: South Florida, not Fort Lauderdale (2026-12-31)

Owner's ask: "Enforce that site wide" (after the Why Us and About changes
below). The site describes New Wave IT as a South Florida company. Fort
Lauderdale is named only as the office (its address; "from its office in
Fort Lauderdale", which every local page states), the two Fort Lauderdale
city pages and links to them (owner: keep them, they rank for Fort
Lauderdale searches), one city in a list of cities served, and other
businesses' locations in the Social Engineering section.

- **Heads**: every non-city page's title, description and keywords
  (`routeMeta.ts`), `DEFAULT_KEYWORDS` and the shell's keywords. The Miami
  and South Florida pages' descriptions keep "from … Fort Lauderdale
  office". Titles stay unique and within 60 characters; `/services`'
  description is 157.
- **Copy**: "an MSP / IT company / provider in (or based in) Fort Lauderdale"
  on the cybersecurity, managed IT, cloud, network and pricing pages, the
  South Florida page's team lines, the blog index, the contact page's
  JSON-LD, `ServiceDetailPage`'s meta, the footer's fallback tagline (now
  the CMS row's words, owner 2026-12-31: "change the footer tagline
  fallback to match"; test `src/components/Footer.test.tsx`). A
  service page's `areaServed` names `AdministrativeArea` "South Florida"
  where it named the city (the shell's six-city list stays).
- **CMS** (migration `20261231130000`, snapshot in
  `docs/geo/evidence/2026-12-31/`, restore in `supabase/rollbacks/`):
  `about.headline` "South Florida's trusted IT partner", `about.years_label`
  "IT for businesses across / South Florida", `footer.tagline` "South
  Florida's trusted IT services partner. Protecting and powering businesses
  across the region." Applied by hand just before the merge. Left: the
  address rows and `trustbar.items` (unread).
- **Blog** (owner: new posts only): the generator writes for South Florida
  (prompt; `LOCATION` in `blogQuality.ts` requires "South Florida" in the
  meta title; the closing line says "our team"). The 16 published posts
  are unchanged.
- **Test**: `src/test/copy/south-florida.test.ts` (every line of site source
  that names Fort Lauderdale is one of the allowed kinds; no non-city page
  head; the shell; the migration), plus the blog location case in
  `blog-quality.test.ts`. A CMS edit in the admin is not checked.

### Homepage: the "Local" stat says "South Florida team" (2026-12-29)

Owner's ask: "change the Local stat to South Florida team". The second of
the hero's three stats keeps "Local" and its label is "South Florida team"
(was "Fort Lauderdale team"), in the code default (`Hero.tsx`) and in the
CMS row production reads (`hero.stats`): migration `20261229120000`,
guarded on the md5 of the snapshot in `docs/geo/evidence/2026-12-29/`, exact
restore in `supabase/rollbacks/`. The migration is applied by hand
(`execute_sql` plus its row in `supabase_migrations.schema_migrations`) just
before the PR merges, so the build that follows reads the new label into the
prerendered homepage. Test: the label case in `Hero.test.tsx` (code default
and the migration's value).

- **Why Us checklist** (owner, 2026-12-31: "Yes" to changing it too): the
  item "Local Fort Lauderdale team" reads "Local South Florida team" on the
  homepage and `/why-us`, in `WhyUs.tsx`'s default and in the CMS row
  `whyus.proof_points` (migration `20261231120000`, snapshot in
  `docs/geo/evidence/2026-12-31/`, restore in `supabase/rollbacks/`; the
  CMS row's other four items, which differ from the code default's fifth,
  stay). Applied by hand just before the merge, as above. Test:
  `src/components/WhyUs.test.tsx`.
- **`/why-us` description** (owner, 2026-12-31: "Yes" to changing it too):
  `IT_PAGE_META['/why-us'].description` (its `description`, `og:description`
  and `twitter:description`) reads "… and a local South Florida team. See
  why businesses across the region choose New Wave IT." (was "a local Fort
  Lauderdale team. See why South Florida businesses …"); code only, no CMS
  row. Test: the `/why-us` case in `it-prerender.test.ts`.
- **`/why-us` title** (owner, 2026-12-31: "Yes" to changing it too): "Why
  Choose New Wave IT — Trusted MSP in South Florida" (was "… in Fort
  Lauderdale"; its `<title>`, `og:title`, `twitter:title` and the WebPage
  name follow). Code only. Its keywords meta still lists "best MSP Fort
  Lauderdale". Test: the title case in `it-prerender.test.ts` (no city
  but South Florida, unshared).
- **About fallbacks** (owner, 2026-12-31: "change the About fallback to
  South Florida too"): `About.tsx`'s defaults say South Florida
  (`ABOUT_DEFAULT_TITLE` "South Florida's trusted IT partner", "A South
  Florida team that understands…", "Based in South Florida, our certified
  engineers…", "IT for businesses across / South Florida"). Production's CMS
  has no `why_reason2_desc` row, so that line is the one /about shows; its
  `about.headline` and `about.years_label` rows still name Fort Lauderdale
  and are unchanged. Code only. Test: `src/components/About.test.tsx`.

### Homepage: the bands under the hero in the dark theme; the hero's stats centred on phones (2026-12-26)

Owner's asks, from a phone screenshot: "Center the 3 of 24/7 local and flat
rate on mobile", then "the bottom sections of the home page are just black
text on white, and then above is gray bubbles. Update the colors and design
with the new theme".

- **Stats** (`Hero.tsx`, `data-testid="hero-stats"`): centred below `sm`
  (the third, which wraps, sits under the middle of the first two),
  left-aligned with the copy from `sm` up.
- **Dark bands** (homepage only): `HOME_BANDS` (`src/lib/homeTheme.ts`)
  gives Services `navy`, Why Us `deep`, Service areas `navy`, between the
  Deep Current hero and footer; `App.tsx`'s `HomePage` and the build's
  `HomeBody` both read it. `BandTone` (`brand/bandTone.ts`: `white`, `base`,
  `deep`, `navy`; `bandGround`, `bandHairline`, `isDarkBand`) is the ground
  of `Section`, `Services`, `WhyUs` and `AreasWeServe`, each defaulting to
  white, so `/services` and `/why-us` are unchanged. On dark: light
  headings (`SectionHeading tone="dark"`), Why Us's cards and steps are
  `.nw-panel-dark` (`index.css`, framed like the hero's picture) over the
  footer's `CurrentField`, `CheckList tone="dark"`, Signal Cyan area links;
  the Services cards (navy, accent borders) read as panels on the navy
  ground, where on white they read as grey.
- **Tests**: `src/components/homeTheme.test.tsx` (grounds, light headings,
  panels, the white default, text contrast at 4.5:1 on both grounds), the
  built-HTML case in `prerenderBody.test.tsx`, the stats case in
  `Hero.test.tsx`.

### Homepage hero: an interactive picture in the GroundSwell hero's manner (2026-12-23)

Owner's ask: "fix the hero image, can we make an interactive image that
depicts security, IT, and support that moves and looks like the groundswell
hero image". The rotating Pexels video (blurred server racks) is gone; the
hero now reads like `/social-engineering/groundswell`'s: copy on the left,
a framed panel on the right, contour lines behind, in New Wave IT's colours.

- **Contours** (`src/components/hero/HeroContours.tsx`, `heroContours.ts`):
  sixteen generated waves rising to the upper right (tide blue and cyan, one
  Continuity Green accent, `ACCENT_LINE`), in two layers that drift slowly
  and lean away from the mouse (CSS variables, mouse pointers only).
- **Picture** (`src/components/hero/HeroScene.tsx`): the New Wave mark sends
  packets (SVG `animateMotion`) down three currents to Security (a scan ring
  round the shield), IT (status lights) and Support (a reply being typed).
  The rows under it (`HERO_PILLARS` in `heroPillars.ts`) link to the Cybersecurity, Managed IT
  and Live IT support pages, in the site's own service copy (no figure but
  "24/7", no "every endpoint"). Pointing at or tabbing to a row (or pointing
  at a node) lights its part; with nobody pointing, the light moves on every
  `CYCLE_MS` (3.6 s). The drawing is `aria-hidden`; the panel adds no
  heading and no chip, so the homepage's heading list is unchanged.
- **Motion** (`useMotionAllowed`): off on the build render and the first
  browser render (the prerendered HTML is the still picture and hydration
  matches it), then on unless the reader asks for reduced motion, followed
  live. Packets and the auto-cycle exist only with motion on; every CSS
  animation in `heroScene.css` runs only under `data-motion="on"` and the
  reduced-motion query stops them again. Off-screen, the drawing's SMIL
  animations pause and the cycle stops (`IntersectionObserver`).
- **Removed**: `HeroVideoRotator.tsx`, its test and `heroVideoClips.ts`; the
  hero no longer uses `CurrentField`. The CSP's `media-src` drops
  `https://videos.pexels.com` (nothing plays video now).
- **Policies** (owner, same day: "Update the policies"): neither the Cookie
  Policy nor the Privacy Policy mentions the homepage video. Pexels stays
  named, for the images on the blog and the SEO landing pages (all 15 posts
  and 4 pages use `images.pexels.com`), and so do its two Cloudflare cookies:
  `images.pexels.com` was checked on 2026-12-23 and sets `__cf_bm` (30
  minutes) and `_cfuvid` (session). The data-saver paragraph (it described
  the video) is gone. Both policies, `legalDocuments.ts` and their sitemap
  entries carry December 23, 2026. `COOKIE_INVENTORY_REVIEWED` stays October
  15, 2026: no full re-scan was made, only the Pexels image host was checked.
  `LegalPages.test.tsx` forbids "homepage video" in either policy.
- **No label above the headline** (owner, same day: "remove the fort
  lauderdale fl from the top"): the line with the cyan dash is gone, so the
  CMS `hero.badge` (production: "24/7 IT Support — Always On, Always Ready")
  is no longer shown; the row stays in the database, unread, and the admin's
  "Badge text" field is gone (`SectionPage.test.tsx` edits "Headline part 1"
  now).
- **Search description** (owner, same day: "remove fort lauderdale from the
  search description too"): `DEFAULT_DESCRIPTION` (`pageMeta.ts`, the
  homepage's and every page without its own) and the shell's description,
  `og:description` and `twitter:description` say "a South Florida managed IT
  services and IT support company serving Broward, Miami-Dade and Palm Beach
  counties"; `pageMeta.test.ts` keeps the city out. The JSON-LD's "an
  office in Fort Lauderdale" is unchanged.
- **Homepage title** (owner, same day: "Change the title too", brand first):
  "New Wave IT | Managed IT Services & Support in South Florida"
  (`HOME_PAGE_META`, the shell's `<title>`, `og:title`, `twitter:title`).
  "Managed IT Services & IT Support in South Florida | New Wave IT" was
  ruled out: it is the South Florida page's title. `it-prerender.test.ts`
  keeps the city out, the length at 60 and the title unshared.
- **Tests**: `src/components/hero/HeroScene.test.tsx` (links and order, no
  heading or chip, no invented figure, the cycle, hold on focus and hover,
  reduced motion, the contours) and the layer and no-video cases in
  `Hero.test.tsx`.

### Supabase migration history matches the repo (2026-12-23)

Owner's ask: "fix the Supabase migration version mismatch". Supabase's check
on `main` failed on every push ("Remote migration versions not found in local
migrations directory"): migrations applied by hand through `apply_migration`
were recorded under the time of applying, some in parts, six not at all.
Full notes and the old-to-new mapping: `docs/supabase-migration-history.md`.

- **Checked first**: every file's effects are in production (130 of 133
  objects, the other three explained; constraints, data and buckets), so
  marking them applied re-runs nothing. One gap, left out on the owner's
  word: the `groundswell-partner-cleanup` job of `20261021140000` was never
  created.
- **Run** (`execute_sql`, never `apply_migration`):
  `supabase/repairs/20261223_migration_history_to_repo_versions.sql`; the
  history now holds exactly the 32 files' versions. The old 33 rows are in
  `supabase_migrations.schema_migrations_backup_20261223`; restore:
  `supabase/rollbacks/20261223_restore_migration_history.sql`. No schema or
  data changed. The "recorded there as version …" notes in older entries
  describe the history before this.
- **From now on**: a migration is applied by the integration when its PR
  merges, or by hand with `execute_sql` plus an insert into
  `supabase_migrations.schema_migrations` under the file's own version.
  `supabase/repairs/` and `supabase/rollbacks/` are never applied by Supabase.

### South Florida page: the office, the areas, a sales structure (2026-12-23)

Owner's ask: `/managed-it-services-south-florida` lists the office and the
areas served, says nothing about where there is no office, and is built to
rank and to sell.

- **Page** (`src/pages/SouthFloridaServiceAreasPage.tsx`): its own layout from
  the brand components, no longer `ServiceCategoryPage`: the office card
  (address, directions by address since the Google listing's pin is wrong,
  phone, hours) beside the three counties with their cities and local pages;
  six services; reasons; the main rates; three steps; six FAQs (also the
  FAQPage node). The Service node's `areaServed` names the counties and the
  cities. Phone and email come from the CMS `footer` rows, like the footer's.
- **Keywords**: `docs/geo/keywords-south-florida-2026-12-23.md` (Ahrefs).
  Title "Managed IT Services & IT Support in South Florida".
- **Every other page** (owner, same day: "remove the no office lines from the
  other pages too"): the Miami, Boca Raton, West Palm Beach, live IT support,
  IT repair, cloud, network and cybersecurity pages say where the office is
  and which counties it serves, never where there is none. Copy never
  implies an office outside Fort Lauderdale either. The owner
  confirmed on-site visits in all three counties the same day.
- **Tests**: `SouthFloridaServiceAreasPage.prerender.test.tsx`;
  `src/test/copy/office-lines.test.ts` (every prerendered page and its
  JSON-LD).

### Huntress and the other tools are off the site (2026-12-21, 2026-12-22)

Owner's ask: "remove the huntress partner from the page, they dont need to
know whats in our stack". The site states Microsoft and Cisco as partners
and never names Huntress, as a partner or a tool.

- **Code**: the homepage cybersecurity card's "Huntress / partner" stat (two
  tiles remain: "Optional" and the Seawall price); the Cybersecurity page's
  sentence; the partner line and tool list on `/it-support-fort-lauderdale`,
  `/it-support-boca-raton`, `/service-category/managed-it-services`,
  `/managed-it-services-fort-lauderdale` and `/managed-it-services-miami`;
  the Network page's partner line; the `WhyUs` and `About` fallbacks;
  `LLMS_PARTNERS` (`llms.txt`: "Partners: Microsoft and Cisco").
- **CMS**: migration `20261221120000` rewrites `whyus.feature_cards` (the
  /why-us card "Partner-Backed Engineers"), guarded on the md5 of the
  snapshot in `docs/geo/evidence/2026-12-21/`; the exact restore is in
  `supabase/rollbacks/`. Migration `20261223120000` (owner, 2026-12-23:
  "remove the trustbar Huntress row from the CMS too") drops the "Huntress
  Partner" item from `trustbar.items` (unread since the carousel went; the
  other four items stay), guarded the same way (snapshot in
  `docs/geo/evidence/2026-12-23/`, restore in `supabase/rollbacks/`). No CMS
  row names a tool now.
- **The other tools too** (2026-12-22, owner: "remove the other tools from
  the pages too"): the "tools its team runs include Microsoft 365, NinjaOne,
  ConnectWise and Cloudflare" lines on the managed IT (service, Fort
  Lauderdale, Miami) and IT support (Fort Lauderdale, Boca Raton) pages, the
  "Microsoft 365 is one of the tools its team runs" clauses in two FAQs, and
  "SuperOps" on `/support` (blurb, description, keywords; the portal card
  says "support tickets" and "the full client portal"). Microsoft 365 stays
  where it is a service sold to clients.
- **Privacy Policy by role** (2026-12-22, owner: "remove them from the
  privacy policy too", then "All stack vendors"): its service providers are
  described by what they do (website hosting and database, email delivery,
  support ticketing, text messaging) where it named Supabase, Resend,
  SuperOps, Twilio and Vercel; the vendor-records line says "our support
  ticketing system" (it had "Super<span>Ops</span>", split so a text search
  missed it); Pexels' video is "delivered through its content-delivery
  network". Pexels, Google Fonts, Vercel Analytics and Google Analytics stay
  named. Effective December 22, 2026 (page and `legalDocuments.ts`).
- **Kept, as legal disclosures**: the Cookie Policy (Cloudflare, Pexels'
  CDN) and the Schedule of Third-Party Services (SuperOps) name providers
  that set cookies or handle data; change them only on the owner's (or the
  attorney's) word. The portal's address is still `newwave.superops.ai`.
- **Test**: `src/test/copy/stack-names.test.ts` (no Huntress, NinjaOne,
  ConnectWise or "tools … team runs" in `src`, `public` or the shell;
  SuperOps and Cloudflare only in the Cookie Policy and the Schedule; the
  Privacy Policy names no stack vendor, which `LegalPages.test.tsx` also
  checks on the rendered page; no tool in any page's title, description or
  keywords; the two partners in `llms.txt`).

### Seawall is optional: managed EDR and the 24/7 SOC at $40 per endpoint (2026-12-21)

Owner's ask: "have Seawall as an option vs on every endpoint, and have SOC
and EDR as optional packages with the cost we used for [the client's] MSA". That
agreement (Addendum A, sent 2026-12-18) prices Seawall at $40 per endpoint
per month and says the base plan's monitoring and antivirus include neither
EDR nor a SOC. The client's name stays out of the site and the docs.

- **One source**: `SEAWALL_RATE`, `seawallPrice()` ("$40 per endpoint per
  month"), `seawallOptionSentence()` and `SEAWALL_INCLUDES` (A.1's five
  parts) in `src/lib/publishedRates.ts`. Not a `pricing_units` row, so
  `ratesDiffer()` does not check it and the quote builder does not list it.
  A test forbids a `$40` literal anywhere else in `src`.
- **Pages**: the homepage's cybersecurity card ("Seawall EDR + 24/7 SOC
  (optional)", stats "Optional" / "$40 per endpoint / month" / Huntress, the
  diagram's "Seawall SOC"); the Seawall page (hero, overview, a highlight,
  three FAQs, the meta description, a monthly Offer on its Service node via
  `servicePageJsonLd`'s new `offer`); the Cybersecurity page (overview,
  highlight, price FAQ, Seawall link, Service and meta descriptions); the
  `/cybersecurity` hero and two of its service cards; the managed IT,
  Fort Lauderdale, Miami and IT support Fort Lauderdale pages add
  `seawallOptionSentence()` where they list endpoint protection.
- **/pricing**: `SeawallPackage` (a one-row table, the five parts, a link to
  the Seawall page) after the price table, and the question "Are managed
  EDR and a 24/7 SOC included in the monthly rates?". Both show only with
  the price list, as every price on that page does.
- **Not stated** (ask the owner first): the agreement's all-endpoints rule
  and its 5% yearly increase.
- **Tests**: the "Seawall as an optional package" cases in
  `SeawallPage.test.tsx` (no "every endpoint" claim, the one price source,
  each page), the package and question in `PricingPage.test.tsx` and
  `PricingPage.prerender.test.tsx`, the card in `HomeOriginalSections.test.tsx`.

### Legal section: the service agreement set, published (2026-12-21)

Owner's ask: merge #96 (2026-10-15), then "Update it and publish now" with
"Remove response times". #96's commit was cherry-picked onto main (it
conflicted in four files and broke 16 tests against two months of changes)
and brought up to date here; #96 is superseded.

- **Pages**: `/legal` (`LegalHubPage.tsx`) and ten documents under `/legal/*`
  (`src/pages/Legal*.tsx`): the Master Services Agreement, five Service
  Attachments (Managed IT, Cybersecurity, Cloud, Projects/Networks/Repairs,
  Marketing and Digital Services), the Schedule of Services, the Data
  Processing Agreement, the Service Level Objectives and the Schedule of
  Third-Party Services. `src/lib/legalDocuments.ts` is the registry.
- **Drafts**: written for the owner's attorney and published ahead of the
  review at the owner's call; the defaults to confirm and the open review
  points are in `docs/legal-service-agreements-2026-10-15.md`. Never describe
  them as reviewed by counsel. Effective December 21, 2026
  (`SERVICE_DOCUMENTS_EFFECTIVE`).
- **No response times**: the Service Level Objectives keep the four
  priorities and say how each is handled; response and resolution targets
  exist only where an Order states them (the rule of 2026-10-26, Q6;
  `response-time-claims.test.ts` scans the pages). The Managed IT attachment
  and the SLO's description and hub summary say the same.
- **Brought up to date**: every page passes its breadcrumb to
  `LegalPageLayout` (Legal › document, `itBreadcrumbs` handles both `/legal/`
  and the nested service-category trail); `LegalDocument.tsx` and the two
  tables use the policy pages' brand classes; the eleven routes have
  `IT_ROUTE_ELEMENTS` rows (build-time bodies); `llms.txt` puts the section in
  Optional (`isLegalSection`); the hub lists the policies with their pages'
  own dates (a test reads them); the sitemap entries carry 2026-12-21.
  Pins: 48 prerendered routes.
- **Links**: the footers' legal links start with "Legal"; the Terms point to
  the hub.
- **Tests**: `src/pages/LegalSectionPages.test.tsx`, plus the layout, SEO,
  prerender and `llms.txt` suites.

### Homepage trust carousel removed (2026-12-21)

Owner's ask, from a phone screenshot of the homepage: "Remove this whole
carousel". The carousel under the hero (`TrustBar`: "Partners and
commitments", its six cards and the "Tools we run" logos, then "Platforms we
manage") is gone from `HomePage` (`App.tsx`) and `HomeBody`
(`prerenderBody.tsx`); `src/components/TrustBar.tsx`, its layout test and the
five `public/logos/*.svg` files it alone used are deleted. Its admin editor
went with it (the `trustbar` descriptor, route, nav entry and their test
lines; the two generic list tests in `SectionPage.test.tsx` now use the
service categories' list). The CMS `trustbar` rows stay in the database,
unread. The partner claims stay on `/why-us` (`whyus.feature_cards`) and in
the pages' copy. Fact sheet, sections 6, 10 and 11.

### Seawall: the managed security platform, under Cybersecurity (2026-12-20)

Owner's ask: build Seawall into the site under security and list its
features. Seawall is New Wave IT's white-labeled managed security platform,
built from two vendors' products the owner named; the site and this public
repository never name them (`docs/geo/fact-sheet.md`, section 12a).

- **Page** `/service-category/cybersecurity/seawall` (`src/pages/SeawallPage.tsx`,
  on `ServiceCategoryPage`): `SEAWALL_FEATURES`, six groups with their parts
  (endpoint protection; 24/7 detection and response; secure access from
  anywhere; security monitoring and exposure; automated response; compliance
  and risk reporting), each part listed on the products' own pages on
  2026-12-20; six FAQs (also the FAQPage node); no published price, a quote
  after an assessment, as for the rest of cybersecurity. The owner confirmed
  the list for every client on 2026-12-20 ("Feature list is right"); parts
  not on it stay off until the owner adds them (fact sheet, section 12a).
- **Trail**: Services › Cybersecurity › Seawall. `itBreadcrumbs` takes an
  optional parent, and `withBreadcrumbs` gives a page nested under a
  `/service-category/` entry its parent's crumb; every other trail is as before.
- **Links**: the Services menu (Core services, after Cybersecurity) and the
  footer's Services column ("Seawall Security Platform"); the Cybersecurity
  page's overview and its first related link.
- **Wiring**: `IT_PAGE_META`, `App.tsx`, `IT_ROUTE_ELEMENTS`, a `vercel.json`
  rewrite, the sitemap; `llms.txt` lists it under Services (its
  `/service-category/` prefix). Pins: 37 prerendered routes, the sitemap list.
- **Tests**: `src/pages/SeawallPage.test.tsx`.
- **SentinelOne is off the site** (owner, 2026-12-20): the "Tools we run"
  logos and the "Platforms we manage" slide (`TrustBar.tsx`; the slide's
  accents re-alternate, 5 logos and 7 tools in `TrustBarLayout.test.tsx`), the
  Cybersecurity page, and the tool lists on `/it-support-fort-lauderdale`,
  `/it-support-boca-raton`, `/service-category/managed-it-services`,
  `/managed-it-services-fort-lauderdale` and `/managed-it-services-miami`;
  `public/logos/sentinelone.svg` is deleted. Production's CMS had no
  SentinelOne text. Fact sheet, sections 10 and 11.

### Groundswell: a TikTok account the owner rejects is never read again (2026-11-17)

Baraguz's brief listed @karen.finds.tiktok, found by a TikTok search on the
name alone and marked unconfirmed; the owner said it is not theirs. The
search finds it again on every run, so the rejection is recorded.

- **`rejectedTikTok(notes)`** (`currents/tiktok.ts`): the customer's notes
  name the rejected handles, on a line (or part between semicolons) that
  names TikTok and says "not", e.g. "Not theirs on TikTok: @karen.finds.tiktok".
  The social step passes them as `TikTokSeed.rejected`; `readTikTok` never
  reads or lists one, whether it came from the website, the Instagram bio,
  the Instagram handle or the search, and its note names it ("Left out as
  not the business's …"), which only the internal brief prints.
- **Baraguz**: `groundswell_customers.notes` (`b76a945e…`) holds the line,
  written on 2026-11-17 (it was null), so "Run again" carries it.
- **Tests**: the two rejection cases in `groundswell-tiktok.test.ts`.

### Groundswell: what the data printed nothing for is left out and marked for review; wrapped tables paginate (2026-11-17)

Baraguz's deck (run `6be4c87e…`) printed slide 10, "What pays back first",
as one change at -$150 and two rows "Not modeled" over "No change pays back
in the medium case on public data alone", and slide 11 said no ad row was
worth running. Owner's rule: when the data returns nothing like this, omit
it and mark it on the audit so it can be reviewed later.

- **`reviewLater(p)`** (`reports.ts`): the full audit's "Sources and limits"
  gains "For review later", listing a change whose return was not modeled
  (`modeledChanges` keeps only changes with `scenarios`; the ranking, the
  slide and the summary print only those), "What pays back first" when no
  change pays back (`paysBack`: `comparison.included` empty; the audit
  section, the cover's "The return we modeled" callout, the deck's `roi`
  slide and the summary's block are left out), and the ad plan when no row
  is worth funding or testing with a modeled return (`deckPlanRows`; the
  deck's ad plan slide is left out, the audit's ad plan section keeps every
  row). Slides after an omitted one move up (`afterReturn`), so the numbers
  run without a gap. Applies to every run, public or linked.
- **Paginate** (`render.ts`): a table or list alone inside a wrapper div
  (the internal brief's `.fixes` and `.copy`) now splits between rows or
  items like a bare one, the wrapper cloned onto each part; the brief's
  fixes table had run onto an unframed sheet.
- **Checked** on Baraguz's stored outputs reprinted locally: the deck 11
  slides numbered 2–11 (was 12, with the two empty slides), the audit's
  last sheet lists the four review items, the summary has no payback block.
- **Tests**: the "left out and marked for review" cases in
  `groundswell-reports.test.ts`; the wrapper case in
  `groundswell-render.test.ts`.

### Groundswell: TikTok read in the Social Current; no empty competitor plan (2026-11-17)

Owner's ask, after Baraguz's rerun (`9cdc5de6…`): bring in TikTok data
however possible (the business drives its traffic from TikTok), put any
missing TikTok tracking in the plan; and stop the duplicate report (a
competitor-plan run with no files beside the one with them).

- **TikTok** (`currents/tiktok.ts`, read inside `runSocial`, output
  `SocialOutput.tiktok`): accounts found by evidence (a TikTok link on the
  website; one in the Instagram bio; the Instagram handle tried on TikTok
  when its name or bio link fits the brand; a TikTok user search by the
  business's name, kept as the business's only when its bio link points at
  its own site). A name-only match is `confirmed: false`, listed in the brief
  for the owner to confirm and never shown to the client. Per account (at
  most `TIKTOK_ACCOUNTS`, 3): followers, likes, videos, bio and bio link
  (`links_to_site`, `bio_link_tagged`), and one page of the latest videos
  (posts in 30 days, median plays, likes, comments, shares, how many TikTok
  marks as ads and how many link to TikTok Shop, the five most played).
  Checked live on 2026-11-17: Baraguz's @baraguz_slimt (44,900 followers, no
  bio link, latest videos all ads with Shop links) and @the_baraguz_family
  (1.7M followers, bio link "Baraguz.com", untagged).
- **Plan** (`visibility.ts`): week 1 leads with `tiktok:pixel` (no TikTok
  Pixel on the site while a confirmed account exists: the Pixel and Events
  API), `tiktok:utm` (a bio link to the site without utm_ tags) and
  `tiktok:bio-link` (an account with 1,000+ followers and no bio link);
  `tiktok:site-link` in week 2; staff notes `tiktok:shop` (Shop sales never
  reach the site or GA4) and `tiktok:confirm`. The client's audit gains a
  TikTok table (confirmed accounts only) in the social area; the brief a
  "TikTok" section (every account, marked); the write-up prompt is told
  never to call an unconfirmed account the business's.
- **Copy targets** (`bestPage`): matched on a page's title, H1 and address
  only (its other headings carry the site's menu: the live run wrote copy for
  the contact page and a flask); a proposal equal to the current text is
  dropped.
- **No empty competitor plan** (`competitorsReady` in `phases.ts`): phase 2
  is not queued when the audit verified no competitor and built no ad plan
  (it could print nothing; Baraguz's `5585440e…` waited in review with no
  files); the reason is `NOTHING_TO_COMPARE`.
- **Seen on the first live run** (`36856ee8…`, 17:20 UTC) and fixed: the
  consumer pruner (`prunerCode`) cut each TikTok video page to 3 videos
  without their statistics (each item repeats its author and carries every
  rendition), so median plays read empty; TikTok's renditions, covers,
  avatars and music are dropped, `author` is dropped inside items, and the
  fields the read uses are priority keys. A search hit matched by a name
  inside a longer word ("barbaraguzmanf" for Baraguz) is no longer a fit:
  the name must be a whole part of the handle or nickname (or start one).
  The run itself was held by the write-up gate (one substantive finding:
  the guard removed "no active ads" claims, leaving two findings empty).
  Owner's choice: top up from the fixes. In the verify check, after the
  claim guard and before the gate, `topUpFindings` (`visibility.ts`) drops
  a finding the guard emptied (`isHollowFinding`) and adds findings from
  the brief's client fixes that rest on a source the run checked
  (`FINDING_FROM_FIX`: each with its source, area, implication and measure;
  the TikTok bio link and tags and Search Console stay in the plan only),
  until the gate counts three substantive findings and there are four in
  all (`TOP_UP`, at most six). The gate's test is `isSubstantiveFinding`
  (`model.ts`), shared by both.
- **Tests**: `groundswell-tiktok.test.ts`, the phase case in
  `groundswell-phases.test.ts`, the step's TikTok output in
  `groundswell-social.test.ts` (its two Instagram counts now leave TikTok
  calls out).

### Groundswell: no blank pages; a national keyword read; the internal visibility brief (2026-11-17)

From Baraguz's audit (run `dfce27c3…`, an online slim-tea brand with no
city). Owner's ask: "resolve the blank page issues", then a second report
that is not customer facing, with the keywords and their searches, the copy
to add and the items that improve visibility at once, suggested in the
first month of the plan. Owner's choices: build it into the engine and
produce Baraguz's now; the partner sees the brief as well as staff.

- **Blank pages** (`paginate` in `render.ts`, run in the page before
  printing): a Letter section (`section.page`) taller than 11 in used to run
  onto an unframed sheet (no band, its footer bar half way down, white
  below; Baraguz's sheet 16 held one bullet) and "n / N" counted sections
  (20) on a 24-sheet file. Now an overflowing section is split into framed
  sheets (kicker "… · continued", the title again), between blocks, table
  rows (the header row repeated) or list items, never leaving a heading
  last; then every footer is renumbered from the sheets. Reproduced from the
  run's stored outputs (24 sheets locally, as stored); after: 25 framed
  sheets, "1 / 25"… Slides (`.slide`) are untouched.
- **National keyword read** (`nationalMarket` in `currents/search.ts`): a
  business with no city whose own profile says it sells online or
  nationwide (`competitors.profile.service_area`) is read for the United
  States (`UNITED_STATES_GEO`); every other business keeps the city rule.
  Baraguz's read had failed ("A valid US city … is required"); the same call
  for the US returns "slim tea" 6,600, "weight loss tea" 8,100 a month.
- **Step `visibility`** (`visibility.ts`, after `plans`, optional): target
  keywords from the data (near misses ranking 4–20, gaps with measured
  searches, rankings to protect, unmeasured ideas; brand searches left out;
  head terms over `HEAD_TERM` after the reachable ones; a page only when it
  holds the keyword's words), quick wins each with evidence and a week
  (placeholder social links, the Google listing's gaps, Search Console, the
  Meta pixel, locale pages in US results, missing descriptions and titles,
  "SOLD OUT" in titles, alt text, near misses, thin pages, a page for the
  largest gap, the AI files and entity), staff-only notes (an audience that
  looks bought; weight-loss searches needing claim-safe copy) and copy to
  paste (one model call; `checkCopy` holds it to search-result lengths, the
  data's numbers, `unsupported_claims` and `HEALTH_CLAIMS`; a keyword with a
  claim or a head term is never written to; a template title without the
  model).
- **The first month in the client's plan** (`planWithFirstMonth`, applied in
  `reportData`, so the audit, slides and summary agree): weeks 1–2 lead
  "Weeks 1–2", weeks 3–4 lead "Weeks 3–6", capped per week (`PER_WEEK`),
  client items only, the write-up's own items after them.
- **Brief** `deliver_internal` (after the summary; `reportsInternal.ts`,
  report kind `internal`, "Internal visibility brief"): every page marked
  internal; the keywords with searches and bids, the copy, the fixes, the
  first month, the sources. Required like every delivery step, but a failure
  on the last attempt is a `note` (as the GEO brief), so the client's reports
  are never held back. The portal lists it to the partner and staff.
- **Migration** `20261107120000`: the report-kind constraint gains
  `internal`. Additive; applied to production on 2026-11-17
  (`groundswell_internal_report_kind`) before the merge.
- **Tests**: `groundswell-visibility.test.ts`, the paginate cases in
  `groundswell-render.test.ts`, the national market in
  `groundswell-public-research.test.ts`, and the step and kind pins.
- **Not verified live**: no run has used the national read, the step or the
  brief yet; Baraguz's brief and reprinted audit were built locally from the
  stored outputs, with the US read above and homepage copy written in the
  session and held to `checkCopy`.

### Intercom Messenger installed and removed (2026-11-17)

The Intercom Messenger (App ID `eep3rzlx`, anonymous visitors, New Wave IT
pages) shipped in #191 and was live for part of the day; the owner cancelled
Intercom and it was reverted the same day. The code, the `vercel.json` CSP,
`@intercom/messenger-js-sdk` and the policies' wording are as before #191
("We do not use a chat widget"). The Cookie and Privacy Policies carry the
effective date November 17, 2026, since a version naming Intercom was
public; `LegalPages.test.tsx` forbids "Intercom" in either. Visitors who
loaded it keep Intercom's own cookies (`intercom-id-eep3rzlx`,
`intercom-device-id-eep3rzlx`, `intercom-session-eep3rzlx`) until they expire
or are cleared; conversations and visitor records live in the Intercom
workspace, the owner's to delete there.

### South Florida SEO and AI search: local pages, raw-HTML schema, a static price list (2026-11-12)

Owner's ask: "use composio to update seo to have us ranking higher in south
florida. also update for ai search and geo". Measured first through Composio
(Keyword Planner, Ahrefs, SearchApi, Firecrawl; `docs/geo/baseline-2026-11-12.md`):
New Wave IT appeared in 0 of 16 localized results and 0 of 9 AI Mode answers,
one page was indexed, and the city searches with demand are Miami, Boca
Raton, Fort Lauderdale and West Palm Beach. Owner, 2026-11-12: "yes we serve
miami-dade and palm beach".

- **Pages** (each on `ServiceCategoryPage`, each saying where the office is):
  `/managed-it-services-miami`, `/it-support-boca-raton`,
  `/managed-it-services-west-palm-beach` and the hub
  `/managed-it-services-south-florida` (one section per county, a link to
  every local and service page). No page outside Fort Lauderdale implies an
  office there. The two Fort Lauderdale pages, the six core service pages and
  `/pricing` gained a question-led overview, FAQs and related links. Copy
  states only what `docs/geo/fact-sheet.md` has a row for.
- **`ServiceCategoryPageData`** gained optional `overviewTitle`,
  `overviewBody`, a section `body`, `faqs`, `faqTitle`, `relatedLinks`,
  `relatedTitle` (`FaqSection`, `RelatedLinks`); a page passing none renders
  as before. `servicePageJsonLd` (`src/lib/serviceSchema.ts`) builds the
  Service node and, from the same list the page shows, the FAQPage node
  (`faqPageNode`).
- **JSON-LD in the raw HTML**: whatever a page hands `usePageMeta` as
  `jsonLd` is captured during the build render (`src/lib/jsonLdCapture.ts`,
  `renderItPage` in `prerenderBody.tsx`) and written as `#page-jsonld`
  (`pageJsonLdScript`), which `usePageMeta` replaces at runtime. The homepage
  passes `HOME_PAGE_JSON_LD`. `it-jsonld-parity.test.tsx` holds the two in step.
- **Prices**: `src/lib/publishedRates.ts` is the one place copy takes prices
  from (`PUBLISHED_RATES`, `usd`, `ratesSentence`). The build reads
  `pricing_units` (`readPricingUnitsForBuild`) and warns when the two differ
  (`priceListWarning`; it does not fail the build). `/pricing` prints the
  list as a static table (`PublishedRates`, `usePricingUnits`) with an
  OfferCatalog (`priceListJsonLd`); its three FAQ answers that state a rate
  show only while the table agrees with `publishedRates.ts`.
- **Entity graph and head** (`index.html`): the homepage title is "Managed IT
  Services & IT Support in Fort Lauderdale | New Wave IT"; the three
  descriptions drop "trusted" and "24/7 IT support"; `areaServed` adds West
  Palm Beach and the three counties; `geo` is the office's rooftop geocode
  (26.1324, -80.1484); `hasMap` and `sameAs` carry the Google listing's CID
  URL; the LinkedIn URL (404) is gone.
- **Links**: `AreasWeServe` (a band on the homepage, in both `HomePage` and
  `HomeBody`, and on `/services`), a "Service areas" row in the footer, and
  the blog generator (`LINKABLE_PAGES` gains the six local pages; every
  post's closing line now ends with a fourth link, to the hub).
  `/review` redirects (temporary) to the Google listing's review form.
- **`llms.txt` and `llms-full.txt`** (`src/lib/llmsTxt.ts`), generated at
  build time from the route registry and the rendered pages.
- **Adding a local page**: the static-page checklist above, plus a link from
  the hub, `AreasWeServe`, the footer row and `LINKABLE_PAGES`.
- **Gate at merge**: typecheck 0, lint 60 problems (as on main), 2,511 tests
  pass and the same 6 Groundswell tests fail as on main, build 0.
- **Not done**: the West Palm Beach page and the hub are short (written
  without the author-and-editor pass the other pages had; the Miami and Boca
  Raton pages had an author and no independent editor); the blog index is
  still client-rendered and `/pricing` re-reads its list on first paint; the
  independent code review and the cross-page doorway review did not run.
- **Owner's side** (nothing in code can do these): the Google Business
  Profile has no street address and its pin is about 100 miles off; reviews
  (hand clients `/review`); Search Console and GA4; listings and citations;
  the real LinkedIn and Facebook URLs. Open questions are in the fact sheet,
  section 13 (what "24/7" covers, what the rates include, the contract term,
  on-site visits in all three counties, the $38 Office 365 unit).

### Groundswell: a slide trimmed to fit keeps its first items, never a bare heading (2026-10-31)

APK9 Academy's delivered deck (run `b9afeed3…`) showed slide 8, Keywords,
with "Holding you back" and "Recommended action" over nothing. Reproduced
from the run's stored outputs: the slide's body (720 px) overflowed by
86 px once `fillAreas` had filled the columns, and `renderPdf`'s fit loop
removed `data-trim` items last-first, so the one fix, the only "Holding you
back" item and then a third "Working" item went, while the headings (not
trimmable) and no fallback text stayed. Four of the six area slides
overflowed (8 items trimmed in all).

- **`fitBoxes`** (`render.ts`, its own export, run in the page): a bare
  `data-trim` goes first (last in the document first); `data-trim="1"`,
  `"2"`, … survive longer; a list emptied by trimming is removed with the
  heading directly over it. `renderPdf` calls it; `trimmed` still counts.
- **Deck** (`reports.ts`): `listHtml(items, trim, keep?)` writes the
  number; on every area slide the first item of each column is `1` and the
  first fix `2`. The same run re-rendered: all six slides carry the three
  parts, 7 items trimmed (the tallest third items).
- **Tests**: `src/test/api/groundswell-render.test.ts` (Chromium-gated:
  the order, the emptied list's heading, a box that fits) and the
  attribute pin in `groundswell-reports.test.ts`.
- Delivered decks are not reprinted; "Run again" prints the new layout.
- Parked: the Ads slide's "Working in your favor" opens with "There is no
  website of its own to check…", a non-strength the model sorted there.

### Groundswell: Google Search's spend and return, measured on the county and the business's own sale (2026-10-31)

APK9 Academy's plan (run `21d13794…`) priced Google Search at $10.01 a click,
13 clicks and $127 a month, and skipped it: at the write-up's $250 average
sale (a category guess) it loses $86 a month, so phase 2 built Meta sets
only. Every APK9 run read Keyword Planner for the city alone: Places'
text-search quota was spent each time (429), and the listing has no address,
so no county. Owner's ask: "take into account the google ad spend and
projected ROI on that … I have to believe they undoubtedly will [pay] on
google ads". Measured on 2026-10-31 with New Wave's Keyword Planner and #185's
seeds: about 1,150 dog-training searches a month in Broward County against
about 140 in Pembroke Pines; the package's model then gives Google $351 a month
at $6.28 a click, breaking even at a $492 average sale (the city: $909).

- **The county without Places** (`keywordsGeography.ts`): with the option
  `geocodeCounty` (the keywords step sets it) and no county from the listing,
  `resolveKeywordGeography` resolves the city, asks Google's Geocoding API
  through Composio (`GOOGLE_MAPS_GEOCODE_ADDRESS_WITH_QUERY`, its own quota;
  checked live: "Pembroke Pines, FL, USA" → Broward County while Places
  answered 429) and takes the county (`countyFromGeocode`: that locality, that
  state, the US) when its constant is the one in the city's state; anything
  else keeps the city. The verification re-read runs the same step, so it
  reads the same market.
- **Break-even sale** (`PlanRow.break_even_sale`, package): the average sale at
  which the medium case nets nothing, all else as modeled (spend ÷ (customers ×
  margin)); null when the return is not modeled, absent on stored plans. The
  full audit's plan rows say "Breaks even at an average sale of $X; this plan
  uses $Y." (`breakEvenNote`), the workspace panel adds the column.
- **The business's own figures** (`model.ts` prompt): prices, an average sale
  or a close rate in `business.notes` (or prices on its own pages) are the
  business's own; the estimates use them and the basis names them. Typing
  APK9's real average sale into its notes and "Run again" reprices every row.
- **Not changed** (owner's calls, put in the PR): what sets the average sale
  without notes (a field on the customer, a published price guide, or the
  model's guess as now), a stop-lossed Google test where the high case pays
  back (like `rival_ads_test`), the CPC basis (Keyword Planner's top-of-page
  midpoint vs LocaliQ's $4.06), incrementality for a business with no site
  (0.82 "not confirmed" vs 0.96).
- **Tests**: the geocoder cases in `groundswell-keyword-geography`, the
  option in `groundswell-public-research`, the break-even in
  `packages/groundswell/test/adplan`, `groundswell-reports` and
  `groundswell-workspace`, the prompt in `groundswell-model`.
- **Not verified live**: no run has used the geocoder yet; whether the model
  takes the notes' figures waits on a run with them.

### Groundswell: an ad plan with upside; a link-in-bio page is nobody's website (2026-10-30)

APK9 Academy's plan (run `bbd8a225…`) showed one Meta row, "skip", $0 in every
case: Keyword Planner was asked three seeds for the city of Pembroke Pines
alone (90 searches a month, below the 100 an angle needs), the industry fell
to `general`, and the one row lost money on the write-up's estimates while
the plan knew nothing of the six rival trainers' advertising. Ahrefs, the
Transparency Center, the ads step and the AI-search step had all read
linktr.ee (DR 94, "40,000 Google ads") as the business's site. Owner's ask:
"how could there be no upside to it, are the competitors running ads?"

- **A link-in-bio page is nobody's website** (`ownWebsite` in `serp.ts`):
  `scanSite` marks one `link_page: true` (`linkPageScan`, `LINK_PAGE_ERROR`),
  keeping its title, headings, social links and phones and none of the link
  service's tags, structured data, logo, colours or technical findings; the
  status stays, so the step does not retry it. Ahrefs (`runSearch`), the
  Keyword Planner URL seed, the ads step (`LINK_PAGE_ADS_NOTE`, no Ahrefs
  paid-pages read), the benchmark accounts (so the ad libraries), the
  AI-search step and the site-pages step (a named skip) all take only the
  business's own site. `baselineFrom` and the website observations say so.
- **Seeds** (`keywordSeeds`, `SEED_LIMIT` 12): the category, the category with
  the city, the profile's services (6) and customer searches (4), the
  homepage headings only without a profile; once each.
- **The county as the market** (`keywordsGeography.ts`): the Places read
  asks for `addressComponents` and `MapsPlace.county` carries
  `administrative_area_level_2`; `resolveKeywordGeography(city, ms, county)`
  resolves the county constant first (`parseCounty`, GAQL `County`, same
  state), labelled "… (the county around <city>)", else the city as before.
- **Pet services** (`industries.ts` `pet_services`, benchmark industry
  "Animals & Pets": LocaliQ 2026 search CPC $4.06, CTR 7.49%, CVR 16.22%;
  Facebook traffic CPC $0.51, CTR 1.85%, leads at the all-industry cost per
  lead, the edition publishing no pet lead figures), Google Search and Meta.
- **Rivals' advertising is evidence** (`rival_ads_test` in the setup file,
  New Wave's rule): `rivalAdsFrom(facts)` lists, per platform, the
  competitors on record (Meta Ad Library running or any ads; Transparency
  Center ads found; Ahrefs paid pages); `buildAdPlan(angles, industry,
  config, { rival_ads })` turns a row the benchmarks say loses money into a
  stop-lossed `test` on a platform where a rival advertises, naming the
  rivals in the reason and the rule in the sources, and never where a rule
  blocks self-serve. `AdPlan.rival_ads`; the verification re-run passes it
  too. The audit's ad plan gains "Competitors advertising" and the "Not
  modeled" line names the minimum; the workspace panel's note names the
  rivals, the too-small angles and what a test is.
- **Tests**: the rival rule and the check in `packages/groundswell/test/adplan`,
  `rivalAdsFrom` and the link-page baseline in `groundswell-adplan`, the
  county in `groundswell-keyword-geography` and `groundswell-maps`, the seeds
  and the link-page reads in `groundswell-public-research`, the scan in
  `groundswell-currents`, the section in `groundswell-reports`, the
  observation in `groundswell-observations`. The sample plan's Google rows
  are now tests (Bayside Garage has paid pages).
- **Seen on the first live run** (`4eb215ec…`, 23:35 UTC) and fixed the same
  hour: the link page tripped the "website could not be read" hold
  (`criticalEvidenceProblems` and `evidenceCoverage` now read a link page as
  no website to check, `not_found`, never a failed read); the planner copied
  the idea objects back as its keywords, so every angle was dropped unseen
  and the fallback angle took every idea (`checkPlan` reads an object's
  `keyword` or `text`, names what it cannot read in `dropped.keywords`, and
  the fallback keeps the searches that share a word with the category or
  the seeds, `contentWords`); a one-word service seed ("Behavior") brought
  another trade's searches ("aba", 140 a month), so a one-word service takes
  the category's first word ("Dog Behavior"). The pet profile and the rival
  test took effect (the Meta row is a test naming Angel Paws). The county
  was not read: Places' daily text-search quota (12,000) was spent that day
  (follow-up: find what spends it), so the market stayed the city.
- **Seen on the third run** (`21d13794…`, 23:57 UTC, its steps split across
  a worker on the old code and one on the new): the last check held it (1
  substantive finding; the figures disagreed because the two workers seeded
  Keyword Planner differently), yet it was delivered: the hold was written
  after the step's done-write, and a second worker claimed the delivery
  steps in between. `runWorker` now holds the audit before marking the step
  done, and `runDeliverFinish` marks only a running run done. The planner
  answered four named angles with no keywords at all, so `checkPlan` gives
  such an angle the ideas that share a word with its name and reads a
  comma-separated string. The Meta row read "Pays back in the medium case
  but not the low one: a small test" (ROI +10%, high case +$3,419 a year).
- **Seen on the fourth run** (`4c3e5498…`, 00:22 UTC, every fix live): the
  qualified seeds held ("Dog Obedience"; no other trade's searches), the
  planner's three named angles carried keywords, and the hold kept the run
  in review. But the planner split 260 searches a month into angles of 40,
  10 and 10, each under the 100 a search campaign needs, so no Google row
  survived; and the ad libraries read only the benchmark's two rivals,
  missing Angel Paws (six Meta ads) third in the list, so the Meta rows were
  skips. `checkPlan` combines angles too small on their own under the
  category when together they reach the minimum (named in `dropped.angles`
  as "combined under …"), and `runAdsLibrary` reads every verified
  competitor (`AD_LIBRARY_RIVALS`, 6; `benchAccounts(ctx, rivalCount)`), the
  benchmark still pairing its two by name.
- Delivered runs keep their plans; "Run again" on APK9 queues the new one.

### Groundswell: competitors that compete, from the business's own words; the area columns filled from the data (2026-10-30)

APK9 Academy LLC (a dog trainer in Pembroke Pines; its website is a Linktree,
its Google listing has no category) was compared with six restaurant pages:
intake could verify no category, guessed one from unrelated search results,
suggested restaurant list pages, and the queued run treated them as entered
competitors, which the engine never re-checked. Owner's ask: fix the
comparison, make the agent catch it, and fill "Observed strengths" and
"Constraints and opportunities" with real data instead of fallback lines.

- **The business's own words** (`businessProfile.ts`): `profileText` and
  `buildBusinessProfile` take `social` (the Instagram bio, `readInstagramBio`
  / `instagramBio`; the Facebook intro); `fallbackProfile` reads the bio
  (`source: 'social'`) when the site says nothing. A link-in-bio page
  (`isLinkPageUrl` in `serp.ts`: Linktree, Beacons, …) is never read for what
  the business does (`categoryFromSite` returns null; `ownScan` leaves it
  out); `inspectBusinessWebsite` takes only the display name and the linked
  accounts from one, with a warning. `categoryFromText` knows dog trainer,
  pet groomer, veterinarian, gym, yoga, martial arts, tutoring, photographer,
  cleaning, HVAC, electrician, pest control, law firm, accountant, insurance,
  florist, bakery, coffee shop, barber, nail salon, tattoo, spa and pizzeria.
- **Candidates that are not businesses**: `DIRECTORY_HOSTS` gains OpenTable,
  Resy, DoorDash, Rover, Zillow, Avvo, Trustpilot and others, with country
  TLDs (`tripadvisor.es`); `isListPage` drops "279 Best Lunch Restaurants in
  …", "LOS 10 MEJORES …", "… Archives", "Discover … Restaurants" pages.
- **Entered competitors are checked** (`checkEntered` in
  `currents/competitors.ts`): with a verified category, each entered
  competitor's homepage title is read; one that fails the word check is set
  aside only when the model agrees (`judgeCompetitors`, the relevance
  judgement as its own export) or, without the model, when its own words
  name a different category outright; a name alone never rules one out.
  Set-asides go in `dropped` ("Entered, but …") and the note; freed slots are
  filled; `persistCompetitors` writes the list whenever it changed. The
  profile (site pages and bio) is built before the entered list is trusted,
  so "6 entered, none added" no longer skips the check.
- **Intake** (`discovery.ts`): the Instagram profile is read whenever a
  handle is given (for the bio; name and site only when missing), the profile
  is built before `findCompetitors` runs and passed as `seed.profile`, and the
  suggested category is the profile's.
- **Agent**: the runs collector reports `competitors_unverified` for a
  delivered growth audit whose competitor step verified no category while
  competitors were entered (`unverifiedCompetitors`); the resolver
  `rerun_competitors` queues a fresh phase 1 from the customer's saved
  details with the competitor list cleared (`queuePublicReread(db, id,
  { competitors: [] })`), the later phases following on their own.
- **Area columns** (`observations.ts`): `areaObservations(facts)` writes
  what the data shows per area (the Google rating and reviews against nearby
  rivals, the listing's gaps; followers, cadence and likes against
  competitors, the bio link; HTTPS, viewport, tags, a booking path,
  structured data, the technical findings, alt text, pages read, prices and
  calls to action; tags, the ad libraries; Ahrefs traffic and domain rating
  against competitors, the verified picks; measured searches, top-10 terms,
  the terms the site misses, the observed results), every figure from the
  data and no sum of them. `fillAreas` puts the model's items first and fills
  to four from these (`fillList`, near-repeats dropped); `safeReportData`
  applies it, so the audit, slides and summary all carry it, delivered runs
  included when reprinted. The columns are "Working in your favor" and
  "Holding you back" (`WORKING_TITLE`, `COSTING_TITLE`), with new fallback
  lines (`NO_WORKING`, `NO_COSTING`).
- **Tests**: `groundswell-observations.test.ts`; the entered-competitor,
  list-page and link-page cases in `groundswell-competitors.test.ts` and
  `groundswell-business-profile.test.ts`; the bio read in
  `groundswell-discovery-service.test.ts`; the collector and resolver in
  `groundswell-agent.test.ts`.

### Groundswell agent: research on six topics that help customers (2026-10-28)

Owner's ask: the agent also scans public data for trends in marketing, SEO,
metadata and social engineering that help GroundSwell's customers. Owner's
choice: "social engineering" is the division's field, not security.

- `DEFAULT_TOPICS` (`research.ts`) is six: AI agent marketing, social media
  marketing, `marketing` (marketing and advertising), `seo` (SEO and AI
  search), `metadata` (metadata and structured data), `social-engineering`
  (brand, websites, integrations and data; its brief says the name is a
  brand and not to research phishing or security). The prompt asks for what
  the agency or its small-business customers could act on.
- `researchOrder`: least recently researched first; `RESEARCH_CONCURRENCY`
  (3) at once; one topic's thrown ask is skipped alone. Six asks a pass, 36
  a day (was 12). The staff screen lists the topics as "A, B and C".
- Tests: the research cases in `groundswell-agent.test.ts`.

### Groundswell: Yelp, Reddit, AI answers; ads for every data set; posts with images (2026-10-27)

Owner's ask: why Uncommon Path's run shows no Instagram data; pull Facebook,
Yelp, Reddit (with its tags) and every AI answer into the plan; generate ads
for every scraped data set and posts with the scraped images. Owner's
choices: the business's own images only (never Yelp's, Google's or a
competitor's), new AI images allowed when labelled, ads on Meta, Google
Search, Reddit and TikTok. Full notes: section 7 of
`docs/groundswell-public-sources-plan.md`.

- **Instagram**: Uncommon Path's profile and Facebook Page are shown only to
  signed-in adults (its 21+ setting), so no logged-out reader sees them. The
  signed-in reader on main (#172, below) now reads the Instagram profile;
  linking the account (staff customer page: "Became a client", link
  Instagram and Meta Ads, Run again) stays the way to the account's own
  insights and the gated Facebook Page. Not a code fault.
- **Steps** (all optional): `reviews` (Yelp toolkit on the instant account:
  phone, then name and city; details, three review excerpts, highlights when
  the plan allows; up to three competitors; `currents/reviews.ts`),
  `community` (ScrapeCreators' Reddit search; mentions, the category's
  questions in the city, communities and recurring words as the tags;
  political, boycott and "avoid" threads left out; `currents/community.ts`),
  `ai_answers` (Google AI Mode through SerpApi, three prompts, who is named
  and first, the cited sources; `currents/aiAnswers.ts`), `presence` (the
  reviews, Reddit and AI plan in code, `packages/groundswell/src/presence.ts`).
  The write-up, the plans step and the full audit ("Reputation and
  community") read them; `presenceForPrompt` in `model.ts`.
- **Facebook in depth**: the first three competitors' Pages are read with a
  page of posts (words and figures, never images); each Page carries
  `engagement` (`facebookEngagement`), shown in the audit's Facebook table.
- **Ads for every data set**: every Meta, Google, Reddit and TikTok ad names
  its `basis` (keywords, Ahrefs, own posts, website, offers, Yelp, Google
  rating, Reddit, AI answers) with its evidence. `channels.ts`: a Reddit set
  on the communities (test budget × `adsets.channel_multipliers`, return not
  modeled) and TikTok sets from the plan's paying rows; alcohol makes both
  the plan for the platform's sales team (age 21, TikTok 25). A Meta proof
  set (`adsets.proof`: 4.5 on 50 reviews, platform named, never review text).
  Delivery: TikTok images at 1080 × 1920 (`IMAGE_SIZES`), the "Reddit and
  TikTok Ad Plan" workbook, images by platform folder, a PDF card per set.
- **Posts** (phase 2 step `posts`, `posts.ts`): the plan's week with images
  at each platform's shape, own photos first, then up to `AI_LIMIT` (3) AI
  scenes through fal (`imageGen.ts`: Composio's `FAL_AI_RUN_MODEL_SYNC`, else
  `fal.run` with `FAL_KEY`; `GROUNDSWELL_AI_IMAGES=off`; model
  `GROUNDSWELL_IMAGE_MODEL`, default `fal-ai/flux/dev`), tagged
  "AI-generated image" on the picture, in `posts.csv` and in the asset meta;
  up to three Reddit replies as the business; one zip. The workspace shows
  post images apart from ad images (the asset route now returns `post`,
  `platform`, `ai_generated`); Headway publishes a post's own 4:5 image.
- **Left out**: Claid (its smart frame only pads; its generative tools could
  not be read here). The readiness row for it is gone.
- **A failed read is never a finding** (2027-01-01, when this was brought up
  to date): `business_unread` (Yelp) and `business.unread` (Reddit) say the
  business could not be looked up, so the plan, the audit, the panels and the
  write-up say "not read" and never "create a listing" or "no mentions". The
  provider's words stay in `detail`, which no page or prompt reads.
- **Tests**: `groundswell-presence-sources`, `groundswell-channel-ads`,
  `groundswell-posts` in `src/test/api/`, `packages/groundswell/test/channels`
  and the proof cases in `adsets.test.ts`; the Facebook, workspace, Headway,
  step-list and needsMs pins follow.
- **Not verified live**: no run has used any of it; fal has never generated
  an image from this code (billed per call); the Reddit and TikTok files
  follow the platforms' published fields, not a live import.

### Groundswell agent: a dashboard and a daily training log (2026-10-27)

Owner's ask: a dashboard on the admin side for the agent, and a daily job
that trains it on the day's fixes, logging what it trains on and how. Full
notes: "Daily training" in `docs/groundswell-agent.md`.

- **Training** (`api/_lib/groundswell/agent/train.ts`): pg_cron
  `groundswell-agent-training` (`17 4 * * *`, after the 04:00 pass) posts
  `{"action":"train"}`; the route answers 202 and trains on (409 while one
  runs, 503 before the migration). Four logged steps: check the unchecked
  resolutions (`verifyResolutions`), gather the fixes and lessons since the
  last run (first run 24 h, at most 7 days), recount every lesson, write the
  playbook (`buildPlaybook`, `diffPlaybook`). One row per run in
  `groundswell_agent_training_runs` (`trained_on`, `steps`, `changes`,
  `counts`, `summary`, `error`). No model call.
- **Playbook** (`groundswell_agent_playbook`): per kind, resolutions best
  first by (held + 1) / (tries + 2) and the ruled out. `allowedResolvers`
  offers them in that order (`playbookScore`; unchanged without an entry),
  `ruleProposal` takes the first, and the advisor's question carries
  `playbook`. Ruling out stays live from the lessons.
- **Dashboard** `/groundswell/admin/agent/dashboard`
  (`GroundswellAgentDashboard.tsx`, nav "Agent dashboard"; the "Agent" entry
  now matches its own path only): counts, both jobs with their last run, the
  14-day held chart, the training log, the playbook.
  `GET /api/groundswell/agent?view=dashboard`.
- **Migration** `20261106120000` (two tables, RLS on, no policies; the job).
  Additive. Applied to production on 2026-10-27 (`groundswell_agent_training`);
  the job posts `train`, which production answers 400 until this PR deploys.
- **Tests**: `src/test/api/groundswell-agent-training.test.ts`,
  `GroundswellAgentDashboard.test.tsx`.

### Groundswell: every PDF in the NWSE house frame (2026-10-27)

Owner's ask: the engine's reports should look like the division's hand-made
reports (the Wildly Primal paid-media report of 2026-10-27): the same headers,
footers and layout, whatever the data.

- **Frame** `api/_lib/groundswell/reportFrame.ts` (`houseCss`, `pageHead`,
  `pageFoot`, `framePage`, `numberPages`, `footLine`, `siteLabel`, `HOUSE`):
  every page opens on a Current Navy band with the division's inline logo
  (the light-on-dark SVG, inlined) on the left and "Prepared for" with the
  client's chip (its logo and name; the chip's rule in the client's colour)
  on the right; an amber mono-caps kicker over a Plus Jakarta display title;
  stat tiles under a cyan, tide or amber rule (label above the value);
  tables with mono-caps column heads and hairline rows, a `Total` or
  `All sets` row in bold; `.callout` (left rule), `.callout-dark` (navy), and
  `.pill`; a navy footer bar carrying "NWSE · <report> · <site> · <date>" and
  "n / N" (`@@PAGE@@` / `@@PAGES@@` filled in by `numberPages` once the
  document is whole). Inter, Plus Jakarta Sans and IBM Plex Mono are inlined
  from the division's fonts. A partner's white-label report keeps the frame
  with the partner's logo (or name) where the division's sits and its name
  in the footer; "NWSE" never appears. The client's colour marks only its
  chip: the house palette carries the rest, so every report reads as one set.
- **Reports**: the full audit (its cover is the headline, the verdict, the
  tiles, the evidence limit and the modeled return as a dark callout), the
  slides (1920×1080 in the same band and bar; a "Slide n" kicker), the
  one-page summary (its links in a row above the footer bar), the benchmark,
  the ad sets and the integrated plan all use it. `baseCss` stays for the ad
  images (`creativeRender.ts`). `AdsetsReportData` and
  `IntegratedReportData` gain `website` for the footer; the deliveries pass
  it. `Preparer`, `preparerFor`, `preparedBy`, `preparerLogo` and `logoImg`
  live in the frame module and are re-exported from `reports.ts`.
- **Verification re-read**: `verify_read_N` gets `needsMs: READ_NEEDS_MS`
  (180 s, the social step's), so a re-read is handed to the next call when
  little time is left rather than cut off; the brewery's run of 2026-10-27
  was held because its round-3 Instagram re-read got 40 s.
- **Benchmark's signed-in read**: `GATED_DEPTH_POSTS` is `GATED_POSTS` (12):
  asked for 24 the actor answered an empty dataset (checked live), so the
  brewery's column stayed "not checked" on the run of 2026-10-27 22:26 UTC.
- **Tests**: `src/test/api/groundswell-report-frame.test.ts`; the slide pin
  in `groundswell-plans.test.ts`, the budget pin in `groundswell-verify.test.ts`
  and the post count in `groundswell-benchmark.test.ts` follow.

### Social Engineering hub: no "remote-first" in the copy (2026-10-27)

Owner's call: "remote-first" says how the team works, not what a client gets,
so the hub says what the client gets instead. The hero's facts line is
"Nationwide · Calls in your time zone · Reported against revenue"; the
industries note and the "Where do you work?" FAQ (also in the FAQPage JSON-LD)
keep "based in Florida … calls in your time zone" without it; the keyword
"marketing agency united states remote" is "small business marketing agency
united states". `pages.test.tsx` forbids the phrase in the division's copy.

### New Wave IT pages: one page header, one title per section (2026-10-27)

Owner's ask: rework the layout of every New Wave IT page (nothing on the Social
Engineering side) with the same colours and flow, less disorganized: no
double-labelled sections, no pill clutter, page headers that match, standard
section titles; a site that instils confidence. Then re-run the SEO and AI
search skill to confirm nothing measured moved.

- **Header** (`components/brand/PageHeader.tsx`, replacing `PublicPageHero`):
  every inner page opens on the same Deep Current band: a visible breadcrumb
  (the trail its BreadcrumbList already states: `IT_PAGE_META[path].breadcrumbs`,
  `serviceGuideMeta`, or the page's own for posts and CMS details), the H1, the
  lede, the actions (`btn-primary`, and `btn-ghost-dark` beside it), optional
  facts. No label above the title, no icon tile. H1 texts are the pages' own.
- **Sections**: `Section` (one band rhythm and hairline), `SectionHeading` (one
  size, no eyebrow on IT pages; `tone="dark"`), `CheckList` (checks, or
  numbered steps with `ordered`), `CtaBand` (the closing band: one action and
  the footer's phone). Titles are plain sentence case ("Overview", "How it
  works", "Core services", "Industry solutions", "Threats we protect against"),
  without two-tone accents.
- **CMS headlines** (`cmsHeadline`): a stored headline shows as stored, with its
  accent only when the CMS sets one. The code's default accent was being
  appended: production printed "Fort Lauderdale's trusted IT partner trusted IT
  partner" (/about) and "…lost in the current. need continuity." (/why-us,
  home). `section_label` values are no longer shown on IT pages (the admin still
  lists them). Pricing keeps `headline + (accent || 'plans')`: the stored
  "Simple, Scalable" needs it.
- **Home** (the owner-approved bento and carousel stay): the carousel has two
  slides (the services slide repeated the Services band below it), icon tiles
  hide on phones, where names were cut off ("Huntress Pa…"); the Services title
  is Plus Jakarta (it named an unloaded 'Staatliches', so browsers drew Impact),
  highlights are check lists (the pills measured 2.65:1 and 2.44:1), industry
  cards lose their fixed height; the hero joins ", make sure…" without a space
  and, with a CMS phone, its "Call Us Now" button calls (it scrolled to
  #services).
- **Pages**: /services, /why-us, /about, /pricing, /contact (`Contact
  showIntro={false}` and a "How to reach us" title), /support (phone fallback
  now (561) 564-1846), /cybersecurity, /codenest, the 12 service
  pages (`ServiceCategoryPage`: "Overview" replaces the identical "Technology
  designed around your operation." on all 12; process sections numbered; the
  guide button only for an `/l/` guide that exists, else "See pricing" (four
  industry pages opened "Guide not found"); "See all IT services" under the
  highlights), the guides, the legal pages (brand tokens for their headings,
  links and tables; text unchanged), /blog and posts (both now render the
  Navbar; post bodies use `.nw-prose`, as the typography plugin is not
  installed), the CMS detail pages and the 404. With `intro` (the division)
  `Contact` renders exactly as before.
- **Figures removed** under the owner's no-unverified-figures rule: the threat
  cards' stats (99.7%, 15M+, 10 Tbps, <60s, 5M+, 100%), "Results in 5 days",
  and the uncited "$4.45 million". Severity is a plain "Critical risk" label,
  not a red, amber, or sky pill. The fact sheet (`docs/geo/fact-sheet.md`
  §2 and §10) marks each as removed or fixed.
- **Status** (owner's choice: make it honest): /status printed made-up figures
  as live data (an uptime per service, "Last checked: 2 min ago", Spectrum
  "Degraded", "Updated every 5 minutes"; production's CMS has no `status` rows,
  so these were the code's defaults). It now links each service to its
  provider's own status page (`src/lib/statusPages.ts`: `STATUS_SERVICES`,
  every link opened on 2026-10-27; Comcast is left out, as Xfinity has no
  public one) and states no status of its own; `StatusIndicator` is gone. A
  CMS list still overrides (`statusServices`): an entry keeps its own https
  link or takes the built-in one for its name, and is not shown with neither.
  The admin's Status editor stores `url` in place of status, uptime and last
  checked (`last_updated` is gone too), with the built-in list as its
  defaults. The description (`IT_PAGE_META['/status']`) no longer says
  "Real-time … Monitor uptime". Held out of the body prerender until the
  owner decided what the page is, /status is now in `IT_ROUTE_ELEMENTS`.
- **With main's GEO audit (#161)**: the page bodies it prerenders are this
  layout, so a reader without JavaScript gets it too. Kept from main: no
  response-time promise in the contact fallbacks (`Contact`, `ContactPage`),
  the live support highlight "Priority handling for critical issues", and the
  trust slide's "Tools we run" caption (owner, Q8: tools, not partners) under
  its one title, "Partners and commitments", in place of the kicker.
- **Unchanged against main (`a2d4d52`), both built on the production CMS**:
  every head but /status's (its description, og:description and
  twitter:description), the sitemap, robots, routes, JSON-LD and analytics
  hooks; all 20 division files byte-identical, and every division and
  GroundSwell page the same DOM and screenshot. The skill's re-run (raw HTML
  with JavaScript off, and rendered): heading-level skips 5 → 0, internal
  links in page content 71 → 84 raw (89 → 101 rendered), FAQ items 24 → 24,
  images without alt 0 → 0, pages with one H1 in the raw HTML 31 → 32 of 34
  (/status; the other two are the blog post, written by `api/blog-page.ts`,
  and the 404 shell), words 11,864 → 11,780 raw. The only links gone are the
  four buttons to guides that do not exist.
- **Tests**: `src/test/it-page-layout.test.tsx` (every IT route: one H1 in the
  header, the breadcrumb's current crumb, no `.nw-kicker`, no level skips, no
  repeated phrase, no word chips, the production CMS rows, the guide and
  services links), `cmsHeadline.test.tsx`, `StatusPage.test.tsx` (the links,
  no status of its own, a CMS list and its links), and updated pins in
  `HomeOriginalSections`, `TrustBarLayout`, `LegalPageLayout`, `Hero`,
  `BlogPostPage`, and `sections.test.ts` (the status entry's shape).

### Groundswell: the operations agent, a 4-hour report, approval from the email (2026-10-27)

Owner's ask: a local, agnostic agent that feeds back errors, resolves them
on approval, sends a 4-hour report and waits for approval from the email,
and learns from logs, data and results. Full notes: `docs/groundswell-agent.md`.

- **Library** `api/_lib/groundswell/agent/`: `types.ts` (Observation,
  IssueRow, Collector, Resolver), `collectors.ts` (runs: failed, held,
  stalled, long-queued, data steps skipped on delivered runs grouped by
  `errorKey`; headway: failed and waiting actions; readiness: the live
  checks; `collectAll` keeps one failure from stopping the rest),
  `resolvers.ts` (`requeue_step`, `release_review`, `recheck_review`,
  `wake_worker`, `retry_action`, `acknowledge`; each with `applies`,
  `describe` (change and rollback in words), `apply`, `verify`),
  `store.ts` (`foldObservations`: open, count, clear, reopen with a lesson;
  `observed_at` makes old history the same sighting; tokens hashed, 7 days;
  lessons, reports and the consultation log), `consult.ts` (Claude through
  `@anthropic-ai/sdk`: `claude-opus-5-5`, effort high, JSON schema output,
  server-side fallback on a decline; `ANTHROPIC_API_KEY`), `propose.ts`
  (one question to Claude with the issues, the allowed keys, the lessons and
  `priorAdvice`, the log of its earlier advice with outcomes; `checkProposal`
  holds the answer to the registry; every ask logged in
  `groundswell_agent_consultations` with what was kept or rejected and why,
  outcomes written back when checked; OpenAI stands in without the key,
  `ruleProposal` without either; a resolver failed twice with no success is
  ruled out), `research.ts` (each pass asks the advisor, with web search: Claude, else
  OpenAI's Responses API web search on the existing key (`researchWithSearch`
  in `openai.ts`), what is new in `DEFAULT_TOPICS` AI agent marketing and social media marketing, or
  `GROUNDSWELL_AGENT_TOPICS`; the ask carries the learnings already held so
  only new ones come back; `checkLearnings` needs a title, a summary and a
  real link, never one known by link or title under any topic (2026-10-30:
  `HELD_DAYS` of learnings, shared by a pass's topics), never one telling a
  story held (`sameStory` on `titleWords`; a page dropped so is known by its
  link after), except the first page from a vouched-for source confirming
  an unconfirmed story, kept with "Confirms …" before its summary (owner's
  call), never one without a
  publication date, never one dated before the window; who published the
  page is read from its link (`learningSources.ts`, 2026-10-28: the
  company's own site, a known publication, or anyone else, kept as an
  unconfirmed source at low confidence, owner's call); stored in
  `groundswell_agent_learnings`, logged with purpose `research` and a
  verdict for every learning in the answer's order (kept, or dropped and
  why; `research_dropped` carries the drops into the "Agent pass" log),
  reported once under "What the agent learned" with who published each
  page), `report.ts`
  (the email and the confirmation page), `agent.ts` (`runAgentPass`:
  verify, collect, fold, propose, report every 4 h while anything is open,
  else daily; `decide`: approve applies now and wakes the worker, dismiss
  mutes 7 days).
- **Route** `api/groundswell/agent.ts`: email links (`?token=&decision=`,
  GET shows the page, POST from its button applies); staff (admin key or
  Bearer): GET the view, POST `report` (202, runs on), `observe` (outside
  observations under `external:<name>`), `approve` | `dismiss` | `reopen`.
- **Migration** `20261104120000`: `groundswell_agent_issues`, `_lessons`,
  `_reports`, `_consultations` (RLS on, no policies) and the cron `groundswell-agent-report`
  (`0 */4 * * *`); `20261105120000`: `groundswell_agent_learnings` and the
  consultations' `purpose`. Additive: the route answers 503 until applied.
- **Screen** `/groundswell/admin/agent` (`GroundswellAgent.tsx`, nav
  "Agent"; `src/lib/groundswellAgent.ts`).
- **Tests**: `src/test/api/groundswell-agent.test.ts`,
  `GroundswellAgent.test.tsx`.
- **Not verified live**: no pass has run against production; the migration
  is not applied yet; no Claude call has been made. Setup in Vercel:
  `ANTHROPIC_API_KEY`; optional `GROUNDSWELL_AGENT_MODEL`,
  `GROUNDSWELL_AGENT_EFFORT`, `GROUNDSWELL_AGENT_ADVISOR`,
  `GROUNDSWELL_AGENT_EMAIL`, `GROUNDSWELL_BASE_URL`,
  `GROUNDSWELL_AGENT_LIVE_CHECKS=off`.
### Groundswell: the three faults on Uncommon Path's run of 2026-10-27 (2026-10-27)

Run `4afe409b…` (queued 00:05 UTC) failed on its GEO brief, skipped its
social step after eight leases, and showed the ad-copy skip in red.

- **GEO brief**: fixed on main by #165 (`geoDelivery.ts` stores the brief
  as `text/plain` under its `.md` name, and a storage failure on the last
  attempt goes in the step's `note` instead of failing the audit); this
  branch's own version (a `text/markdown` type with a bucket migration) was
  dropped in favour of it at the merge.
- **Social step**: #164 already caps every read by the deadline. The eight
  leases came from the step being claimed about two minutes into each call
  (after the six gathering steps), with too little left for the Apify
  fallback. `StepDefinition.needsMs` names the time a step wants
  (`SOCIAL_NEEDS_MS`, 180 s, on `social`); when an earlier step used the
  call's time and less than that is left, `runWorker` hands the step back
  uncounted (`pending`, the claim's attempt undone, outcome `deferred`) and
  ends the call, so the next heartbeat runs it with a whole call. A call's
  first step always runs, so no step waits for ever.
- **Ad copy**: every row of the brewery's plan was a skip (the searches lose
  money at the published rates; TikTok alcohol ads are not self-serve), so
  `copyTargets` was empty and the step threw a `PermanentStepError`, which
  the run card prints in red. Nothing failed: `runAdcopy` now finishes with
  no ads and a `note` (`noCopy`), the full audit shows the plan without a
  copy section as before, and the card shows the step done.
- **Tests**: the hand-back and the budget pin in `groundswell-engine.test.ts`,
  the note in `groundswell-adcopy.test.ts`.
- The failed run itself is not resumed by a deploy: "Run again" on the
  workspace card queues a fresh run once this is live.

### Groundswell: a step cut off mid-call is given up after three leases; social reads keep to the deadline (2026-10-27)

Seen on the first Uncommon Path run after the AI search PR: the `social` step
was claimed at 00:08, 00:18, 00:29 and 00:39 UTC, ten minutes apart, with no
error text: each call was cut off by the function's time limit (the Apify
fallback for the age-gated profile alone may wait 300 s), nothing was
written, the 600 s lease ran out, and `claim_next_audit_step` handed the step
out again with `attempts + 1`, for ever, since `MAX_ATTEMPTS` was checked
only in the catch path.

- **Engine** (`runWorker`): a claimed step with `attempts > MAX_ATTEMPTS` is
  not run: an optional one is skipped and a required one fails the audit,
  with "The step ran out the worker's time limit 3 times without finishing."
- **Social step**: `timeBudget(ctx, cap)` caps every ScrapeCreators (90 s)
  and Apify (300 s) read at the time left before the worker's deadline, so
  a read can time out with an error (and retry or skip) instead of the call
  dying silently.
- **Tests**: the reclaimed-lease case in `groundswell-engine.test.ts` and
  the deadline case in `groundswell-social.test.ts`.
- The run then finished every step in three minutes, and showed two more
  faults, fixed the same day: the assets bucket allows `text/plain`, not
  `text/markdown`, so `deliver_geo` failed three times and, being a delivery
  step, failed the audit after its three PDFs were printed (`GEO_BRIEF_TYPE`
  is `text/plain` now, the `.md` name stays, and the last attempt records a
  storage failure in `note` instead of failing the run); Ahrefs' prompt set
  has no Claude source ("models do not support Ahrefs dataset"), so every
  Brand Radar call was refused (`ASSISTANTS` drops `claude`; the Site
  Explorer citation count had answered: 2 citations of the brewery's site,
  both on Google AI Mode); and an llms-full.txt larger than the read cap
  now counts as present with its size unknown (`bytes: null`).

### Groundswell: the benchmark's social depth reads a gated profile through the signed-in reader (2026-10-27)

The competitor benchmark's "Where each account stands" showed the brewery's
column as "not checked": `social_depth` read posts and reels through
ScrapeCreators only, which the age gate refuses. Now `depth()`
(`currents/socialDepth.ts`) falls back to the signed-in reader
(`readGatedItems` in `currents/social.ts`, `GATED_DEPTH_POSTS` 24) on a
refusal the reader gets past (`gatedRefusal`: age, restricted, blocked;
never private), maps its items with `gatedRawItem` (reels told from posts by
`post_type`, carousels by their media count, views as plays), and keeps the
audit's follower count over the actor's. Each account carries `read_via`
and the output `business_read_via`; the source line names the reader when
used. Test: the gated case in `groundswell-benchmark.test.ts`.

### Groundswell: a refused output write is a failed try; outputs are made storable; the pruner keeps the post list (2026-10-27)

Seen on the first run with the signed-in reader (21:46 UTC): the worker
logged the social step "done" twice while PostgREST refused its PATCH with
400 (80-byte body, PGRST102's size), nothing was written, and the lease ran
out each time. `runWorker` never read the done-write's error.

- **Engine**: the done-write's error now throws ("Could not record the
  step's output: …"), so the catch path records it and retries, skips or
  fails as for any other failure. Every output, persisted patch and error
  message goes through `storable` (`api/_lib/groundswell/storable.ts`):
  strings made well-formed (a lone surrogate, half an emoji left by a
  `slice`, becomes U+FFFD; NUL is dropped), which jsonb otherwise refuses
  ("Unicode low surrogate must follow a high surrogate"; checked on
  production). `cut(s, n)` is the surrogate-safe truncation; the social
  step's caption cuts use it.
- **Pruner** (`prunerCode`, consumer executor): a ScrapeCreators post page
  (about 850 KB for twelve posts: the poster's 40-field profile on every
  post, fourteen image sizes each) was pruned to `items: [null, …]` because
  the node budget (960) went on the profile's long tail first, so the
  benchmark's social depth read zero posts for every competitor
  ("Posts per week 0", "Not enough data"). The post lists and the fields
  the Currents read are now priority keys, `user` inside an item is
  dropped (the top-level profile stays), more profile junk is dropped, and
  the budget is 2,400 nodes under the same 19 KB output cap.
- **Tests**: `groundswell-storable.test.ts`; the storable and refused-write
  cases in `groundswell-engine.test.ts`; the twelve-post page in
  `groundswell-composio-consumer.test.ts` (runs the Python pruner).
- Not verified live until the next run: whether the social step's write
  now lands (if it still fails, the recorded error names why).

### Groundswell: a signed-in reader for age-gated Instagram profiles (2026-10-27)

Owner's ask: a scraper that gets past Instagram's age gate, so the
brewery's own posts and figures are read without linking the account.
Found and checked live on 2026-10-27: the IntroPix actor on Apify
(`intropix/instagram-posts-reels-scraper`, `GATED_ACTOR` in
`currents/social.ts`), which runs sessions of its own (no login or cookie
from the business) and answered for `uncommonpathbrewing` with followers,
posts, likes, comments, reel views, captions and full-size image links,
where ScrapeCreators was refused and Apify's stock scraper listed nothing.
Run through Composio's generic `APIFY_RUN_ACTOR_SYNC_GET_DATASET_ITEMS`
(`maxPosts` 12, `maxTotalChargeUsd` 1; about two tenths of a cent a post).

- **Social step**: a profile turned away as age-restricted, restricted or
  blocked is read by the signed-in reader first (`readGated`; `gatedProfile`
  and `gatedPosts` map its items, one per post with the profile repeated,
  onto what `summarizeInstagram` and `mediaFrom` read), then by Apify's
  stock scraper as before; `read_via` stays `apify`. A private account is
  still never read.
- **Creative step**: the signed-in reader sits between ScrapeCreators and
  the stock scraper for the business's own images.
- Readiness row label; tests in `groundswell-social.test.ts` (the actor's
  item shape as answered that day) and the call order in
  `groundswell-adsets.test.ts`.
- The actor's terms forbid scraping private individuals and keeping raw
  data past transient use (30 days); the engine reads businesses only and
  stores summaries and the images it renders ads from.

### Headway: the measurement never waits on a link (2026-10-27)

Owner's ask: with no account linked, the 30-day measurement sat blocked on
`link:google_analytics`. Now `groundswell.measure` (`apply.ts`) queues the
integrated plan when the customer is a client with an active linked account
(`integratedReady`) and otherwise `queuePublicReread` (`phases.ts`): a fresh
phase 1 run from the customer's saved details, so the next report compares
the plan with today's public data (rankings, the listing, estimated traffic);
a phase 1 run already queued or running is returned, never a second one. The
planner (`plan.ts`) plans the measurement from any delivered run, with
`blocked_by: []` and a detail that says which path applies; the result
carries `phase` and `basis` (`linked` | `public`). What public data cannot
give (impressions, clicks, spend, cost per lead, Instagram insights) still
needs the link. Tests: the measurement cases in `groundswell-headway.test.ts`.

### Headway: the implementation service, its page, and the agent that carries the plan out (2026-10-26)

Owner's ask: with GroundSwell largely done, the division sells one
implementation service with the six services listed under it; a name and
brand for it; the admin switches each customer's services on by what it
pays for; a setup checklist (ids, API keys, or logins when a client would
rather not link); and the agent that applies the recommendations through
Composio and the client's accounts. The name is **Headway** ("Progress you
can measure."; `docs/headway-branding.md` has the rules, the masters under
`public/brand/social-engineering/headway/`, and the alternatives weighed;
not trademark-cleared). GroundSwell finds and plans; Headway carries it out.

- **Catalogue** `src/lib/headway.ts` (pure, shared by the browser and the
  API): the six services (the division's slugs; a test holds them in
  step), `HEADWAY_SERVICE_INFO` (what runs through the linked accounts,
  what the team carries out, what each needs), `SETUP_ITEMS` (four kinds:
  `link` = a Composio-linked account, `id`, `access`, `secret` = a login
  held encrypted; an `alternative` lets a login stand in for a link),
  action shapes and statuses.
- **Migration** `20261101120000`: `groundswell_customer_services` (what a
  customer pays for, staff-set), `groundswell_setup_items` (typed items;
  ids in `value_hint` in clear, logins AES-256-GCM under
  `GROUNDSWELL_SECRETS_KEY` in `value_encrypted` with the last four
  characters as the hint; reveals recorded), `groundswell_headway_plans`,
  `groundswell_headway_actions` (proposed → approved → applying → applied |
  failed, or declined; a brief → done; `depends_on`, `scheduled_for`,
  `blocked_by`, a lease). RLS on, no policies. The worker cron also fires
  while an approved action is due. Additive: the route answers 503 until
  the tables exist.
- **Engine** `api/_lib/groundswell/headway/`: `plan.ts` turns the newest
  delivered run's outputs into actions, one per thing to do, in the plan's
  own words (Instagram posts from the social plan's week, JPEG images
  rotating from the creative step, each on its next weekday; the Google
  search campaign and each Meta set, built paused, with a second "turn on"
  action that waits on the first; the website changes and new pages as
  briefs plus the sitemap through Search Console; the scan's tracking gaps;
  the benchmark's differences; the integrated plan queued 30 days on; the
  monthly report), only for the services switched on; `checklist.ts` builds
  the setup checklist from the enabled services, the client-accounts table
  and the setup rows; `apply.ts` runs approved automatic actions as the
  client's linked account (`executeToolAs`, never the shared lookup):
  `INSTAGRAM_POST_IG_USER_MEDIA` + `…_PUBLISH`, one `GOOGLEADS_BATCH_MUTATE`
  (budget, campaign paused, geo target when Google has the city, negatives,
  ad groups, keywords, RSAs; enable = `GOOGLEADS_MUTATE_CAMPAIGNS`),
  `METAADS_CREATE_CAMPAIGN` (paused) + `…_AD_SET` + `…_AD` (live under the
  paused campaign, ZIP-radius targeting from the listing; enable =
  `METAADS_UPDATE_CAMPAIGN`), `GOOGLE_SEARCH_CONSOLE_SUBMIT_SITEMAP` once
  the sitemap answers, and `queuePhase('integrated')`. Three tries for a
  hiccup, one for a plain problem (`ApplyProblem`); a still-blocked action
  stays approved saying what it waits on. `background.ts` applies due
  actions after the audit worker and right after an approval.
- **Route** `api/groundswell/headway.ts` (partner for its own customer, or
  a Groundswell admin): GET the view; `?reveal=` (staff) a stored login,
  recorded; PATCH services (staff); PUT a typed item; POST plan | approve |
  decline | done | retry. Payloads never leave the server; a partner sees
  no error text.
- **Portal**: `HeadwayPanel` (`src/groundswell/workspace/`) on the staff
  customer page (always) and a client's partner page: services with
  switches (staff), the checklist with Add / Mark as given / Not needed /
  Reveal, Build the plan, the actions grouped by service with Approve /
  Mark done / Try again / Decline, polling while something applies.
  `src/lib/groundswellHeadway.ts` is the browser side.
- **Site**: `/social-engineering/headway` (`content/headway.ts`,
  `SocialEngineeringHeadwayPage`, `headwayPageSeo`: a Service with the six
  as its offer catalogue), wired through site.ts, seo.ts, preload.ts,
  routes.tsx, App.tsx, vercel.json, the sitemap. The services menu is the
  Headway menu, the footer column is headed Headway, the hub band and every
  service page place the six under it. The six URLs are unchanged.
- **Tests**: `src/test/api/groundswell-headway.test.ts` (catalogue,
  checklist, planner, route, every tool against fake answers, the loop),
  `HeadwayPanel.test.tsx`, the Headway cases in `pages.test.tsx`, and the
  navigation, responsive, preload and integration pins.
- **Not verified live**: no tool has run against a real account; the
  Composio payload shapes follow the tools' published schemas (read on
  2026-10-26) and want one live run per tool. Setup in Vercel:
  `GROUNDSWELL_SECRETS_KEY` (any long random string) before a login is
  stored. Meta interests are not set by the tool (named in the result);
  Facebook, TikTok, LinkedIn and YouTube posts, GBP changes and website
  edits are briefs for the team.

### Groundswell: AI search reading and the GEO developer brief (2026-10-26)

Owner's ask: in the reporting and analytics, gather the current AI search
stats, pull what is needed to improve, and make a developer file that can be
applied to the site. Shipped as step `ai_search` (Current "Search", optional,
after `ads_library`, before `model`) and the delivery step `deliver_geo`
(phase 1, after the summary; the plan doc's section 2.4 is this).

- **Rules** (`packages/groundswell/src/aiSearch.ts`, pure): `AI_CRAWLERS`
  (GPTBot, OAI-SearchBot, ChatGPT-User, ClaudeBot, PerplexityBot,
  Google-Extended, Googlebot, Bingbot, CCBot), `parseRobots` and
  `robotsAccess` (RFC 9309 reading: the crawler's own group over `*`, the
  longest matching rule, `$` anchors; allowed | blocked | restricted |
  no_robots), the citability rubric `CITABILITY_RUBRIC` and `scorePage`
  (100 points: answer-first opening, question headings, depth, facts, FAQ,
  title and description, a next step, JSON-LD, readable without JavaScript,
  canonical; a check the evidence cannot answer is named as unknown and left
  out of that page's denominator), `unsupportedClaims` ("award-winning",
  "voted best", "#1"…), `improvementsFrom` (each with evidence and action,
  highest priority first; CSP only ever report-only), `ownerQuestions`, and
  `buildGeoBrief` (the developer file).
- **Step** (`api/_lib/groundswell/currents/aiSearch.ts`): robots.txt,
  /llms.txt, /llms-full.txt and /sitemap.xml read through `readPublicText`
  (which now takes `userAgent` and `acceptStatuses`, and returns the kept
  security `headers`); the homepage fetched as GPTBot (`GPTBOT_UA`) and
  compared with the ordinary scan; the JSON-LD entity (`readEntity`:
  LocalBusiness or any subtype, @id, address, telephone, hours, sameAs,
  FAQPage); the site's phones against the Google listing's; the security
  headers; a score for the homepage (raw) and every page the site-pages step
  read (as text); then Ahrefs Brand Radar through Composio toolkit
  `ahrefs_mcp` (`readAiVisibility`: `…MENTIONS_OVERVIEW_ENTITIES`,
  `…SOV_OVERVIEW_ENTITIES`, `…AI_RESPONSES_ENTITIES`,
  `…CITED_DOMAINS_ENTITIES`, `AHREFS_MCP_SITE_EXPLORER_AI_RESPONSES_COUNT`;
  brands by name and domain, the business against up to five competitors,
  across ChatGPT, Perplexity, Gemini, Google AI Overviews, Copilot and Claude,
  US, Ahrefs' prompt set), each read best-effort with what failed in
  `visibility.error`. `toolkitOf` maps `AHREFS_MCP_…` to `ahrefs_mcp`;
  readiness gains its row (instant account).
- **Reports**: the full audit gains an unnumbered "AI answers" section after
  the observed search results (`aiSearchSection`: crawler access, the files,
  the entity, citability by page, mentions and share of voice, citations of
  the site, the cited domains, the questions where a brand was named, what to
  change) and two source lines; the write-up prompt sees `ai_search`
  (`aiSearchForPrompt`: verdicts and figures, never the rubric notes) with
  a rule that zero mentions is not "nobody asks". The workspace gains an
  `ai_search` panel; `gaps.ts` and `STEP_LABELS` know both steps.
- **Developer brief** (`api/_lib/groundswell/geoDelivery.ts`): `deliver_geo`
  stores `<Business> - GEO Developer Brief (<date>).md` as an `export` asset
  (`text/markdown`; it shows under the workspace's downloads with the import
  files). It is the owner's GEO prompt template filled from the run: inputs
  (with the owner's own entries left as `{{…}}`), ground rules, the measured
  baseline (robots table, files, entity and NAP, headers, the score per page
  with the rubric, Brand Radar), the improvements, the owner's question list,
  and phases 0 to 5 (recon, fact sheet, one draft PR, factual copy, guarded
  data migrations, the weekly runbook). Every delivery step stays required:
  without an `ai_search` reading the step writes nothing and says so.
- **Public page**: metric group `ai-search` (`groundswellMetrics.ts`,
  `/social-engineering/groundswell/ai-search`, in the sitemap and
  `vercel.json`), its sources being what the engine reads.
- **Tests**: `packages/groundswell/test/aiSearch.test.ts` and
  `src/test/api/groundswell-ai-search.test.ts` (provider-shaped Brand Radar
  answers as the Ahrefs API v3 documents them on 2026-10-26, the step, the
  facts, the audit section, the panel, the delivery against `fakeSupabase`).
- **Not verified live**: no run has read Brand Radar through Composio yet;
  the readiness row and the first run will confirm the `ahrefs_mcp` account
  answers (the consumer account lists it as linked).
### No response-time promises; pricing subheadline to the code default (2026-10-26)

GEO audit, fact sheet Q6 and Q2: no SLA backs "within one business day",
"sub-hour response times" or "responding in minutes", so the copy promises no
response time. Migration `20261102120000` rewrites `contact.email_sub`,
`contact.subheadline`, `contact.success_body` (and sets `pricing.subheadline`
to the code default now that the tiers are gone), each guarded on the md5 of
the snapshot in `docs/geo/evidence/2026-10-26/`; the exact restore is in
`supabase/rollbacks/`. The code fallbacks in `Contact.tsx`, the `/contact`
description in `routeMeta.ts`, the Fort Lauderdale IT support CTA and the live
support page's description and highlight say the same without a time.
`src/test/copy/response-time-claims.test.ts` scans the public pages,
components, route registry and shell for a promise coming back (the service
guides' generic industry figures and the two unrouted pages are skipped).

### Schema founding year and headcount from the owner (2026-10-26)

GEO audit, fact sheet Q5: New Wave IT was founded in 2022 and has 5–10
employees. `index.html`'s Organization said 2009 and 10–50, with no source;
both are corrected and pinned in `division-integration.test.ts`.

### Schema hours from the owner (2026-10-26)

GEO audit, fact sheet Q3: the office is open Mon–Fri 8am–6pm and there is a
24/7 emergency line. `index.html`'s LocalBusiness `openingHoursSpecification`
says Mon–Fri 08:00–18:00 (it claimed 24 hours a day), and two `contactPoint`s
carry the support line's hours and the emergency line's 24/7 availability;
the CMS `contact.address_sub` / `contact.phone_sub` lines already said this.
Pinned in `division-integration.test.ts`. The Google Business Profile's
schedule is the owner's to correct in the profile.

### Pricing tiers retired (2026-10-26)

Owner's answer in the GEO audit (`docs/geo/fact-sheet.md`, Q2): the
published price list is the `pricing_units` table (the quote builder on
`/pricing` and the two Fort Lauderdale landing pages); the SaaS / HaaS /
Support tiers in `site_content` (`pricing.tiers`) were never rendered by
`/pricing` and are retired. Migration `20261103120000` deletes the row,
guarded on the md5 of the snapshot
(`docs/geo/evidence/2026-10-26/site_content-pricing-tiers.snapshot.json`),
idempotent; the exact restore is `supabase/rollbacks/20261103120000_restore_pricing_tiers_row.sql`
(that folder is never applied on its own). The admin's `pricing` descriptor
keeps only the headline block ("Pricing page"); `PRICING_TIERS` and the nav
keywords for tiers are gone, and the "unreadable stored list" test uses the
service cards instead.

### Every New Wave IT page renders its body at build time (2026-10-26)

From the GEO audit baseline (`docs/geo/baseline-2026-10-26.md`): all 41 New
Wave IT pages and the 8 blog posts served an empty `<body>` to a reader
without JavaScript; only the GroundSwell pages carried copy.

- **Static routes**: `src/lib/prerenderBody.tsx` (`renderItBody`,
  `isPrerenderedItPath`) renders the real page component for every route in
  `prerenderedItRoutes()` plus the homepage with `StaticRouter`, the same way
  the GroundSwell prerender does; `vite.config.ts` loads it through the Vite
  SSR loader and `renderRouteHtml` (`injectRootBody`) puts the markup in
  `#root`. The homepage is `dist/index.html` itself (Vercel serves that file
  for `/` from the filesystem before any rewrite, checked on the preview), and
  the empty shell moves to `dist/_shell.html` (`SHELL_FILE`), which the
  `vercel.json` catch-all rewrites the SPA fallback routes to and
  `api/_lib/spaShell.ts` reads for blog posts; `robots.txt` disallows it.
  `/groundswell` (a lazy chunk) keeps the shell; `/status` did while its
  figures had no source, until the owner's call on 2026-10-27 (above).
- **CMS copy**: `readCmsContentForBuild` (`src/lib/prerenderContent.ts`)
  reads every `site_content` row with the anon key at build time and
  `seedContentCache` (`content.ts`) hands it to `useContent`, so the static
  HTML carries the saved copy, not the code fallbacks. Without credentials
  (a local build) the fallbacks render with a warning; with credentials a
  failed read fails the build. A CMS publish shows on the live page as
  before, but reaches the static HTML only at the next deploy.
- **Reveal animations**: `FadeIn` renders a plain div on the server, and
  `revealInitial` (`animation.ts`) starts `Hero`'s and `Services`'
  `motion.div`s from their visible state there, so no static copy sits at
  opacity 0.
- **Blog posts**: `api/_lib/blogPostBody.ts` renders the post's Markdown
  (react-markdown, `renderToStaticMarkup`) into `#root` from
  `blogPageHtml`; a missing post or an outage keeps the root empty.
- **Tests**: `src/lib/prerenderBody.test.tsx` (every literal `<Route>` in
  `App.tsx` has a row; one H1 per page; the seed shows), `prerenderContent.test.ts`,
  the body cases in `it-prerender.test.ts`, `blog-page.test.ts` and the
  homepage rewrite in `division-integration.test.ts`.

### Groundswell: a toolkit with several linked accounts (2026-10-26)

SerpApi was re-linked in Composio with a working key beside the old account
that answers 401, and a Composio call that names no account while two are
linked is refused ("Multiple serpapi accounts connected. Specify which to use
via the 'account' field"), so the engine treated SerpApi as failed and fell
through to SearchAPI. `executeConsumerTool` (`composioConsumer.ts`) now reads
that refusal, lists the toolkit's accounts once (`defaultAccount`:
`COMPOSIO_MANAGE_CONNECTIONS` `list`, the `is_default` account, else the first
active one), runs the call again naming it, and keeps the choice per toolkit
for the function instance (`chosenAccounts`, cleared with the session). The
old 401 account can stay or go; the default is the one that answers. Test:
the "several linked accounts" case in `groundswell-composio-consumer.test.ts`.

### Division pages: ledgers and rule columns in place of card grids (2026-10-24)

Owner's ask: the grids of identical bordered white cards (icon tile top-left,
arrow top-right, "Learn more") read as machine-made. Two editorial patterns
replace them across the division and the GroundSwell pages (`division.css`):

- **`.nwse-ledger`**: rows under hairlines, no fill or radius
  (`.nwse-ledger-dark` on navy). Used by the hub's services and a service
  page's related services (one `<ol>` each, `data-role="service-ledger"`:
  the service icon in its pillar's colour, the title, the summary,
  an arrow that steps on hover; the whole row is the link; two columns of
  rows from lg; no "Learn more"), `OutcomeList`, `FaqList`, the customers
  and apps lists, and GroundSwell's metric groups (`MetricsGrid`,
  `data-role="metric-group"`) and each metric page's metrics.
- **`.nwse-rule`**: an open column under a 2px rule in its colour role
  (`--nwse-rule`; `.nwse-rule-dark` for the light hairline on navy). Used by
  `PointGrid` (`variant` is kept for callers but ignored),
  `RoadmapGrid` (`CardLabel plain`: the icon uncontained), `PillarCards`,
  `PillarStrip` (the active pillar's rule in its colour), `MetricTiles`,
  GroundSwell's `ReportGrid`, today-vs-plan, the metric pages' feeds and
  example, and the navy `gs-growth-panel`s (`groundswell.css`).
- `GlanceStrip` sits between two hairlines; the hub's family band is an open
  two-column band under a hairline. `.nwse-card` keeps its shape (a test pins
  it) for what is a thing in itself: tables, the sample viewer, ad previews.
  `.nwse-soft`, `.nwse-tint` and `.nwse-glass` stay defined; nothing in the
  division uses `.nwse-soft` or `.nwse-glass` now. The `.gs-service-grid`
  rules are gone with the grid.
- **Tests**: the service-row, customer-row and metric-group pins in
  `responsive.test.tsx` and `pages.test.tsx` follow (no `.nwse-card` or
  `.nwse-icon` inside a service ledger; "Learn more" is gone).

### GroundSwell page: the metrics it gathers, each with why it matters (2026-10-24)

The public GroundSwell page (`/social-engineering/groundswell`) now opens on
the metrics the engine actually pulls, grouped the way the reports group them,
and each group has its own page.

- **Content** `content/groundswellMetrics.ts`: `groundswellMetricGroups`, one
  per group (search, google-listing, competitors, social, website, ads,
  your-accounts; the slugs live in `site.ts` as `GROUNDSWELL_METRIC_SLUGS`,
  with `groundswellMetricPath`, and a test holds the two in step). Each group
  has its headline, summary, the card's one-line `matters`, the page's `why`,
  what it `feeds` (which plan), its `metrics` (name, `what` is measured,
  `source`, `why`), `limits` (what is not measured, printed, never hidden),
  where it appears in the `reports`, the brewery's `example` only where the
  engine measures it, and its own meta. Every metric is one
  `api/_lib/groundswell` reads or models today; a test forbids sources the
  engine does not use (PageSpeed, the Wayback Machine, a Maps rank).
- **Main page**: a "What it measures" section (`#metrics`, first after the
  jump nav; `MetricsGrid`: one card per group with why it matters, its first
  three metrics and a link to its page). The Currents explorer names the
  engine's real sources (Keyword Planner, Ahrefs, a public Google search, the
  Places API, public Instagram and Facebook, the site's HTML and Firecrawl,
  the Ads Transparency Center and the Meta Ad Library) and gains an Accounts
  Current; the "Where does the data come from?" FAQ says the same. The
  header's section links take `sectionsAt` (`GroundswellMarketingLayout`), so
  they jump within the main page and lead back to it from a metric page.
- **Metric pages** `pages/SocialEngineeringGroundswellMetricPage.tsx`
  (`/social-engineering/groundswell/<slug>`): hero with the breadcrumb, why it
  matters with what it feeds and the example, every metric as a card, limits
  and where it appears on navy, links to the other groups, the CTA. Wired
  through `seo.ts` (`groundswellMetricPageSeo`, in `allDivisionPages` after
  the GroundSwell page), `routes.tsx`, `preload.ts`, `App.tsx`, `vercel.json`
  rewrites, the sitemap, and the build-time body render (`prerenderBody.tsx`:
  `renderGroundswellBody(path)`, `isGroundswellPublicPath`), so each page's
  HTML carries its content. `GroundswellSectionBand` is the shared band.
- **Tests**: the "GroundSwell metrics" cases in `pages.test.tsx`, the metric
  pages in `prerenderBody.test.tsx`, `preload.test.ts` and
  `division-integration.test.ts`; the positioning and icon sweeps include a
  metric page.

### Groundswell: competitors that compete, the site's pages, and the two plans (2026-10-24)

From the Wildly Primal run of 2026-10-23 (audit `40b49eba…`, held in
review): its Maps table listed SERVPRO and a plumber beside a health coach
(the nearby query ran on the listing label "Services"), and Instagram,
Facebook, the ad libraries and the later Ahrefs reads all came back with
"Composio public-data reads are paused because the credit balance is empty".
Checked live the same day: ScrapeCreators itself answers HTTP 402
"insufficient credits" (its balance, not Composio's), the SerpApi connection
answers 401 "Invalid API key", and Firecrawl answers (1,045 credits).

- **Credit pauses are scoped** (`providerBudget.ts`): a provider's own
  refusal (ScrapeCreators' 402, say) pauses only that toolkit for 30 s and
  the error names it with its words ("ScrapeCreators has run out of credits
  (…), so its reads are paused. Add credits at ScrapeCreators…"); only a
  message naming Composio's wallet pauses every read. `executeTool` and the
  consumer executor pass the slug through (`assertPublicReadBudget(slug)`,
  `pausePublicReadsForCredits(message, slug)`).
- **Business profile** (`api/_lib/groundswell/businessProfile.ts`): what the
  business does from its own site, through one OpenAI call held to the
  site's words (`checkProfile`: a category or service whose words are not on
  the site is dropped; the wording rules in `serp.ts` stand in without
  OpenAI). Relevance (`filterCompetitors`): a candidate must share the
  profile's category wording (`sharesCategory`; directories such as Yelp,
  Indeed and Facebook never pass), and the model then judges what passed,
  with a reason each; nothing the words dropped comes back.
- **Competitors step** (`currents/competitors.ts`): reads the business's own
  pages (Firecrawl, up to six, within a budget) for the profile; candidates
  from Places, from a public Google search of the profile's own queries
  (SerpApi: the local pack and the organic results, `fromSerp`) and from
  Firecrawl's web search when SerpApi cannot answer (`fromWebSearch`); one
  candidate per website; then the relevance check. Output gains `profile`,
  `pages`, `dropped` (name and reason, for staff and the reports) and each
  pick's `source` and `reason`. The intake's discovery shares the lookup.
  The Maps step keeps only nearby listings that share the category wording
  (`relevantNearby`).
- **Site pages step** `site_pages` (`currents/sitePages.ts`, Current Site,
  after `site`, optional): Firecrawl `map` lists the site's URLs,
  `choosePages` picks the ones that say what it sells (home, about, services,
  programs, pricing, FAQ, contact, the blog; never legal or account pages),
  each read as main-content markdown and summarised (`parseScrapedPage`:
  title, headings, word count, calls to action, prices seen, excerpt), plus
  each competitor's homepage. Pages the competitors step already read are
  reused. Facts gain `site_pages`, `profile` and `competitor_picks`; the
  write-up prompt sees `website_pages`, `business_profile` and
  `competitor_picks`; the full audit's website section gains "Pages read",
  the competitors section "Why it competes" and "Left out as not competing".
- **Plans step** `plans` (`api/_lib/groundswell/plans.ts`, after `adcopy`,
  optional; rules in `packages/groundswell/src/plans.ts`): one OpenAI call
  writes the **website optimization plan** (page-by-page changes with
  priority, reason and evidence; pages to add for measured searches; how to
  tell it worked) and the **social media plan with its first week of posts**
  (platforms and cadence, pillars, Monday to Sunday: platform, format, hook,
  caption ready to paste, call to action, visual, hashtags). `checkPlans`
  keeps only what the rules allow: a change names a page that was read (or
  "site-wide"); a sentence with a number not in the data is dropped, and an
  item left empty goes with it; a caption with an unsupported claim or a
  competitor's name is dropped; one post a day; what went is named in
  `dropped`. Reports: the full audit gains "Website optimization plan" and
  "Social media plan: the first week" (plus the posts, four to a page) after
  the 90-day plan, and the later sections move down (`next()` numbering);
  the slides gain `content_week` before next steps; the summary lists the
  week; the workspace gains `site_pages` and `plans` panels.
- **Social step**: each profile keeps `recent_captions` and `hashtags`
  (text only; a competitor's images are still never kept), and the output
  `hashtags_seen`. **SERP**: `questions` ("People also ask") beside
  `related_searches`. **Readiness**: a Firecrawl row. Gap lines and
  `STEP_LABELS` for both steps.
- **Three public search providers** (`serp.ts`: `SERP_PROVIDERS`,
  `serpSearchCall`, `mapsSearchCall`; `maps.ts`: `serpMapsSearch`,
  `mapsRowsFrom`, `serperPlaceRows`): SerpApi, then SearchAPI (Composio
  toolkit `search_api`, `SEARCH_API_SEARCH` with `engine: google` or
  `google_maps`), then Serper (Composio's instant account,
  `SERPER_SEARCH_WEB`, `SERPER_SEARCH_MAPS`), the first that answers; all
  three answer in SerpApi's shape, so `parseGoogleSerp` reads them, and
  Serper's `places[]` is mapped onto `local_results` keys. Only a refused
  Composio key stops the read; every provider's refusal is named in the
  error. `GoogleSerp.provider` records who answered. Readiness rows for
  `search_api` and `serper` (instant). Checked live on 2026-10-24 in the
  consumer account: SearchAPI (`search_api_drow-assman`, 100 credits) and
  Serper answer; SerpApi's active account still answers 401 and the new
  sign-in sits at "initiated".
- **Tests**: `groundswell-site-pages`, `groundswell-business-profile`,
  `groundswell-plans` in `src/test/api/`, `packages/groundswell/test/plans`,
  the relevance and search cases in `groundswell-competitors`, the scoped
  pause in `groundswell-composio`, the captions in `groundswell-social`,
  `relevantNearby` in `groundswell-maps`, the questions in
  `groundswell-public-research`; the step-order pins in the ad-copy and
  benchmark tests.
- **Live side on 2026-10-24, 14:40 UTC**: ScrapeCreators answers again
  (24,998 credits; Wildly Primal's profile and posts read); SearchAPI is
  linked and answers; SerpApi's default account still answers 401 "Invalid
  API key" and the re-added one never finished its sign-in (the engine now
  falls through to SearchAPI). Then "Run again" on Wildly Primal's workspace
  card. The held run itself is unchanged.

### Support: SuperOps connected, new-ticket alerts, branded reply template (2026-10-23)

- **SuperOps account**: subdomain `newwave` (`newwave.superops.ai`, US). The
  token goes in Vercel as `SUPEROPS_API_TOKEN` with `SUPEROPS_SUBDOMAIN=newwave`,
  never in the repo. The portal's ticket list (`getTicketsForRequester`) asked
  for `technician { name }`, which SuperOps refuses (requester, client, site
  and technician are JSON scalars), so it could never have loaded; it selects
  `technician` bare now.
- **Alerts** (`api/support/ticket-alerts.ts`, `api/_lib/ticketAlerts.ts`):
  SuperOps' `TICKET_CREATED` webhook (header `x-superops-webhook-secret` =
  `SUPEROPS_WEBHOOK_SECRET`) or `x-admin-key` runs a check: the 10 newest
  tickets (`getRecentTickets`, plus `getTicketById` for any id the delivery
  names), those under an hour old, each alerted once
  (`support_ticket_alerts`, migration `20261031120000`) by text through
  Twilio (`SUPPORT_ALERT_SMS_NUMBERS`, else `SUPPORT_AGENT_SMS_NUMBERS`) and
  email through Resend (`SUPPORT_ALERT_EMAIL`, default josh@newwaveitfl.com).
  The webhook is created through SuperOps' API (`createWebhookSubscription`);
  docs/support-page.md section 4 has the call.
- **Email templates**: eight requester notices in `docs/superops/requester/`
  (created, requester replied, note added, resolved, closed, and the portal
  account's Welcome, Password Reset and Profile Update) and `docs/superops/reply-base-template.html` (a SuperOps Reply Template the
  technician types above: SuperOps sends a reply as typed, with no notice
  wrapping it, so the old `#Reply` notice template was removed), plus four
  staff notices in `docs/superops/technician/` (new
  ticket, assigned, requester replied, SLA warning), pasted into SuperOps'
  Notification Center by hand (its API cannot edit templates); logo PNGs
  `public/brand/email/new-wave-it-logo-on-{dark,light}.png`.
- **Live on 2026-10-23**: webhook `8016098266579877888` (TICKET_CREATED);
  tickets #3265 and #3266 alerted by email. `SUPEROPS_API_URL` must stay
  unset (the portal host `newwave.superops.ai` answers 403). Texts wait on
  Twilio's settings in Vercel.
- **Portal links (2026-10-26)**: the client portal is `https://newwave.superops.ai`
  (requesters sign in there; SuperOps' own emails link there). The site's
  default `super-ops.newwaveitfl.com` had no DNS record, so `/support`'s portal
  link failed; `CustomerPortalCard` now defaults to the real portal. Template
  buttons link to it as a fixed address: a `#` placeholder cannot sit inside
  an `href`, and the pasted `#Ticket Link` button went out as a dead link.
- **Tests**: `src/test/api/support-ticket-alerts.test.ts`.

### Groundswell: age-gated Instagram profiles, the Facebook Page, and the public-sources plan (2026-10-22)

Uncommon Path's two live runs read nothing from Instagram: ScrapeCreators
answered "Instagram blocked access to this public profile" while the two
competitors read fine, and Instagram's own logged-out page for the handle is
an error page where a public profile redirects to sign-in. The account is
shown only to signed-in adults (Instagram's minimum-age control, which
alcohol brands set), so no logged-out scraper sees it; the Facebook Page is
gated the same way (hence "no Ad Library id" for every brewery).

- **Social step** (`currents/social.ts`): a profile blocked twice falls
  back to Apify (`APIFY_SCRAPE_INSTAGRAM_PROFILES`, `…_POSTS`, capped);
  `summarizeInstagram` reads Apify's field names; snapshots carry
  `read_via`, `restricted` and a `note` (`RESTRICTED_NOTE`) the full audit
  prints and the write-up prompt is told about. The business's Facebook
  Page (the site's link, `include_gated_profile: true`) is read with one
  page of posts, each competitor's without (`SocialOutput.facebook`,
  `facebook_competitors`; `summarizeFacebook` looks figures up by their
  usual names, the answer shape being unread yet). The audit's social
  section gains the Facebook table; `creative.ts` takes the Facebook posts'
  images before the website's share image (`origin: 'facebook'`); the
  ads-library step passes `include_gated_profile`. Readiness gains an Apify
  row; the step label is "Instagram and Facebook".
- **Plan** `docs/groundswell-public-sources-plan.md`: the diagnosis, what
  shipped, and the steps to come on the public scrape tools (Facebook in
  depth, Yelp and Untappd reviews, Reddit mentions and flair tags, Ahrefs
  Brand Radar AI visibility), how each feeds the plan, the ad sets and new
  posts, and the posting hooks the owner connects later (Meta Ads and
  Instagram publishing as a client's own account, from an approval).
- **Tests**: the Apify fallback, the note, the Facebook cases in
  `groundswell-social.test.ts`; the social section in
  `groundswell-reports.test.ts`; the Facebook images in
  `groundswell-adsets.test.ts`; the Apify row in the readiness test.
- **Field names** come from ScrapeCreators' documentation (the plan doc
  lists them): Facebook `followerCount`, `likeCount`, `rating`,
  `ratingCount`, `pageIntro`, `adLibrary.pageId`; posts `text`, `url`,
  `reactionCount`, `commentCount`, `publishTime`, `videoDetails.thumbnailUrl`.
  `refusal()` tells Instagram's refusals apart ("Profile is age restricted",
  "…restricted", "…private", Composio's "blocked access"): age and
  restricted go to Apify, private gets `PRIVATE_NOTE` and no paid read.
- **The owner's choice for the age gate: link the account.** Staff can now
  mark any customer a client and link its accounts (New Wave's own customers
  had no way): `api/groundswell/accounts.ts` (Groundswell admins via
  `resolveViewer`; GET/POST/DELETE as the partner route, PATCH `{ stage }`;
  the sign-in returns to `/groundswell/admin/customers/:id`; rows carry
  `linked_by: staff:<email>`), its answers shared with the partner route in
  `api/_lib/groundswell/accountLinking.ts`; `staffAccountsApi` and
  `setStaffCustomerStage` in `groundswellWorkspace.ts`; the staff customer
  page (`GroundswellCustomer.tsx`) shows the stage button and the
  `AccountsCard` (which takes an `api` prop now). The `social` step reads a
  linked client's Instagram first in every phase (`linkedInstagram`,
  `summarizeLinkedInstagram`, `mediaFromGraph`, `LINKED_MEDIA_FIELDS`;
  `read_via: 'linked'`, `SocialOutput.linked_note` for staff), the public
  reads being the fallback. Tests: `groundswell-accounts.test.ts`, the
  linked cases in `groundswell-social.test.ts` and the staff page cases in
  `CustomerWorkspace.test.tsx`.
- **Not verified live**: Composio's consumer executor refused every call on
  2026-10-22 ("SSRF guard blocked request"), so whether Apify reads a gated
  profile waits for the next run. A signed-in Chromium reader for gated
  profiles was not built (the permission classifier refused it; see the
  plan doc).

### Groundswell: three phases, ad sets, and a workspace per customer (2026-10-22)

Owner's choices: the runs through the Composio project were poor, while the
same tools under a consumer account (outside a project, with its own linked
accounts) ran well. So phases 1 and 2 run on the consumer account and only
phase 3 uses the project (the client's linked accounts). Each phase starts
the next on its own; no button, no prompt.

- **Consumer account** (`composioConsumer.ts`): Composio Connect's MCP
  endpoint (`COMPOSIO_CONSUMER_API_KEY`, the `ck_…` key from Composio's For
  You page; optional `COMPOSIO_CONSUMER_MCP_URL`), called as
  `COMPOSIO_MULTI_EXECUTE_TOOL`. Large answers are saved in Composio's
  sandbox and read back pruned (`prunerCode`). With the key set, `executeTool`
  (`composio.ts`) goes there; the project key stays for client accounts.
  Readiness checks the consumer's toolkits (`checkConsumer`); with it, the
  project key is no longer required. Keyword Planner retries without
  `customer_id` there.
- **Phases** (`phases.ts`, `PHASE_INFO` in `groundswellValidation.ts`): each
  is its own `marketing_audits` row (`phase` audit | competitors |
  integrated, `source_audit_id`); the engine reads the source chain's outputs
  first (`StepContext.inherited`). 1 Audit (`STEPS`), 2 Plan against
  competitors (`COMPETITOR_STEPS`: the benchmark data reused from phase 1
  when it read them, `creative`, `adsets`, the benchmark and ad-set PDFs), 3
  Integrated plan (`INTEGRATED_STEPS`: `linked`, `search_terms`, the required
  `integrated` step, `adsets` again). `deliver_finish` queues the next phase
  (`queueNextPhase`, never twice); phase 3 only for a client with an active
  linked account.
- **Starting runs** (`startQueuedRuns` in `engine.ts`): the app gives each
  queued run its phase's steps. It claims a run by setting `started_at`
  while it is still queued (queueing and requeue leave it empty; a claim
  older than `START_LEASE_MS` is taken over), replaces its old steps, then
  moves it to running only while `started_at` still holds its claim. Without
  the `phase` column it is `start_queued_audits` as before. Full auto: the
  heartbeat starts queued runs up to `MAX_RUNNING` (3);
  `GROUNDSWELL_AUTO_START=off` turns that off.
- **Ad sets** (`packages/groundswell/src/adsets.ts`, step `adsets`): from the
  ad plan, Meta and Google sets for three goals, each with its mechanism and
  KPI: leads, engagement (`engagement_share` of the spend boosting the
  business's best posts) and rankings (searches where Ahrefs has it at
  positions 4–20). Each set is priced at low / medium / high
  (`budget_multipliers` [0.5, 1, 2] × the plan's base case; search spend
  stops at the clicks the area supplies) with clicks, leads, revenue and
  return, and a conservative–upside range at the medium budget. Setup file
  section `adsets` (New Wave's rules, each with its basis).
- **Images** (`creative.ts`): the business's own Instagram posts (phase 1's
  media, ScrapeCreators, Apify, then the site's og:image), at least 500 px.
  `creativeRender.ts` renders 1080×1350 ads (the photo above, the words on a
  band of the brand colour) and carousel slides with a caption.
- **Exports** (`reportsAdsets.ts`, `files.ts`): a Meta bulk-import workbook
  (Ads in the example's 18 columns, paused; Ad sets; Forecast), a Google Ads
  Editor CSV, the ad images and carousel as zips, and the "Ad Sets" PDF.
  Stored in the private `groundswell-assets` bucket (`assetStore.ts`,
  `groundswell_assets` rows).
- **Phase 3** (`integrated.ts`, `packages/groundswell/src/actuals.ts`): the
  account's own cost per click (from 50 clicks) and cost per lead (from 5
  leads) replace the published ones within ±15%; the published Google
  conversion rate stays (an account counts whatever it counts). The write-up
  is held to the account's figures; "Integrated Plan" PDF.
- **Workspace** (`api/groundswell/workspace.ts`, `workspace.ts`, `viewer.ts`;
  files through `api/groundswell/asset.ts`, only paths recorded for the run):
  a partner sees only its own customers and their runs, never error text;
  staff on `GROUNDSWELL_ADMIN_EMAILS` see everything. Screens:
  `CustomerWorkspace` (one card per phase, Start or Run again or why not,
  progress, reports, downloads, ad images, carousel, photos, data panels,
  earlier runs; it polls while a run waits or runs) on the partner's
  customer page (Drive-era audits listed below it) and on the new staff
  pages `/groundswell/admin/customers` (`GroundswellCustomers`: search,
  partner and stage filters, each phase's state) and `…/customers/:id`. The
  staff nav's "Audits" is now "Run queue".
- **Migration** `20261029120000`: the two columns, the wider report kinds,
  `groundswell_assets` (RLS on, no access for anon or authenticated), the
  bucket, and the worker cron firing while a run is queued too. Applied to
  production on 2026-10-22 in three parts (`groundswell_phases_columns_assets`,
  `…_report_kinds`, `…_worker_cron`). Every statement can run again.
- **Tests**: `groundswell-composio-consumer`, `-phases`, `-adsets` (prints
  the PDF and renders the images when Chromium is there), `-integrated`,
  `-workspace` in `src/test/api/`; `packages/groundswell/test/adsets.test.ts`
  and `actuals.test.ts`; `src/groundswell/workspace/CustomerWorkspace.test.tsx`
  and the workspace cases in `portal.test.tsx`.
- **Not yet**: the Meta workbook and Google CSV follow the example and the
  importers' documented columns, not a live import; Keyword Planner on the
  consumer account needs a Google Ads customer id it can read.

### Groundswell: a client's runs read its linked accounts (2026-10-22)

PR 4 of the prospect/client plan. The same audit and the same four reports
for both stages: a client's run reads the accounts a partner linked, and a
prospect's reads public data. Linked figures outrank the public estimates
where they overlap; nothing linked ever stops a run.

- **Step** `linked` (`api/_lib/groundswell/currents/linked.ts`, Current
  "Accounts", after `ads`, before `model`, optional). `loadLinkedAccounts`
  reads the audit's `customer_id`, the customer's stage and its active
  `groundswell_client_accounts` rows (a missing column or table reads as a
  prospect; any other read error retries). A prospect, a customer moved back
  to prospects, or a client with nothing active gets `{ linked: false,
  services: [], note }`. Each active row is read as its own connected account
  (`executeToolAs` in `composio.ts`, never the shared lookup), in parallel and
  best-effort: GA4 (the property matching the website, channel totals and
  landing pages), Search Console (the domain property, exact totals from the
  daily rows, 28-day window ending 3 days back), Google Ads (the first
  non-manager customer, campaigns over `LAST_30_DAYS`, micros to dollars),
  Instagram (profile, account insights as totals, the recent posts) and Meta
  Ads (the active ad account, spend, leads and messages from `actions`). A
  service that fails carries `problem` (a plain sentence; a stale link says to
  link again) and `detail` (for staff, never printed). `findKey` looks
  through Composio's wrappers; rates are stored as whole percentages so the
  write-up can quote them. `WINDOW_DAYS` is 30.
- **Facts**: `Facts.linked` (the step's output when it tried anything;
  `isLinkedOutput`), `linkedForPrompt` as `client_accounts` in
  `factsForPrompt`, so the write-up and the reviewer see the figures and
  `allowedNumbers` allows them; the system prompt says they outrank the
  public estimates and are never listed under `cant_see`.
- **Reports**: the full audit gains "8 · Your accounts" ("From the business's
  own accounts": a table per service read, "Not read this time" for the
  rest) before the plan, and the later sections move down one; the sources
  list each service's `source` and the gaps list each `problem`. Every cover
  (audit, slides, summary) carries `linkedLine`: "Includes the business's own
  Google Analytics 4, …". No new slide. A prospect's reports are unchanged.
- `STEP_LABELS.linked` "Linked accounts"; `gaps.ts` names a skipped step.
- **Tests**: `groundswell-linked.test.ts` (every service against provider-
  shaped answers, failures, the loader's fallbacks, the facts), the account
  case in `groundswell-composio.test.ts`, and the "client's own accounts"
  cases in `groundswell-reports.test.ts`.
- **Not yet**: Keyword Planner still runs on New Wave's shared Google Ads
  connection, not the client's; a failed read does not update the row's
  status (the portal's refresh does); the benchmark steps and the ad plan do
  not read the linked data.

### Groundswell: a client's linked accounts (2026-10-22)

PR 3 of the prospect/client plan. Owner's choices: a partner links a client's
accounts in the portal, signing in with the client through Composio's hosted
connect flow; the accounts are Google Analytics 4, Google Search Console,
Google Ads, Instagram and Meta Ads (Google Business Profile has no Composio
toolkit and is dropped for now; the scraped Maps listing stays). Runs that
read the linked data are the next PR.

- **Catalogue** `CLIENT_SERVICES` (`groundswellValidation.ts`): key,
  Composio toolkit, label, what it brings; `isClientService`,
  `ClientAccountStatus`.
- **Composio** (`composio.ts`): a client's accounts live in New Wave's
  project under the user id `client:<customer id>` (`CLIENT_USER_PREFIX`,
  `clientUserId`); the shared lookup never picks one, and `clientConnection`
  finds a client's by that id. New calls: `authConfigFor(toolkit)` (an
  enabled auth config, Composio-managed first), `createConnectionLink`
  (`POST /connected_accounts/link` with `auth_config_id`, `user_id`,
  `callback_url`), `getConnectedAccount`, `deleteConnectedAccount`
  (`revoke_on_delete`); `composioJson` is the shared request.
- **Migration** `20261028120000`: `groundswell_client_accounts` (one row
  per customer and service: the Composio account id, auth config, user id,
  status pending | active | failed | expired | disabled, when linked and
  checked; RLS on, no policies). Additive: the route answers 503 without it.
- **Route** `api/groundswell/partner-accounts.ts` (partner session; the
  customer must be the partner's and a client): GET `?customer=` lists every
  service with its state after asking Composio about pending accounts and
  active ones not checked for `RECHECK_MS` (`refreshClientAccounts`,
  `statusFrom`, `accountsView` in `clientAccounts.ts`; a failed or expired
  link reads as a plain sentence, never Composio's text); POST
  `{ customer, service }` starts the sign-in (replacing an old link) and
  answers `redirect_url`, with Composio bringing the browser back to the
  client's page `?linked=<service>`; DELETE `?customer=&service=` removes
  the connection and forgets it.
- **Portal**: `AccountsCard` on a client's page (`GroundswellCustomerPage`):
  a row per service with its chip, Link / Link again / Unlink; back from a
  sign-in it polls for a couple of minutes. `listClientAccounts`,
  `linkClientAccount`, `unlinkClientAccount` in `groundswellPartner.ts`.
- **Readiness**: one `authconfig:<toolkit>` check per client service
  ("Client sign-in: …"): whether the Composio project has an auth config
  partners can link through; never counted against readiness.
- **Tests**: `groundswell-client-accounts.test.ts`, the connect-flow and
  client-lookup cases in `groundswell-composio.test.ts`, the sign-in rows in
  `groundswell-readiness.test.ts`, the accounts cases in `portal.test.tsx`.
- **Not yet**: New Wave's own clients (partner_id null) have no staff
  screen for linking; the engine does not read linked data.

### Groundswell: prospects and clients (2026-10-22)

Owner's choices: a prospect (a lead) is entered and its public data is read;
a client is a business the partner works for, whose own accounts get linked
(Google Business Profile, GA4 + Search Console, Google Ads, Meta: the next
PR); one record with two stages, so "Became a client" moves it over and
everything gathered as a prospect stays on its page; the same reports for
both, one from linked data and one from public data (the PR after).

- **Migration** `20261027120000`: `groundswell_customers.stage`
  ('prospect' | 'client', default prospect) and `became_client_at`. The
  customers migration is now `20261024130000`: it shared its version with
  the review-status migration, and Supabase's preview branch refused the
  duplicate on every PR that added a migration.
  Additive: the route reads them only where they exist (42703 fallback:
  every customer is a prospect; moving one answers 503).
- **Route** `partner-customers.ts`: `?stage=` filters the list; `?id=`
  adds `stages_available`; POST takes `stage: 'client'`; PATCH `?id=`
  with `{ stage }` moves a record (`became_client_at` set or cleared).
  `CUSTOMER_STAGES` / `isCustomerStage` in `groundswellValidation.ts`.
- **Portal**: `/groundswell/prospects` and `/groundswell/clients`
  (`GroundswellProspectsPage`, `GroundswellClientsPage` in
  `GroundswellCustomersPage.tsx`, one `Customers stage=` list; the branding
  panel stays with the prospects); `/groundswell/customers` redirects to
  the prospects; the record page keeps `/groundswell/customers/:id` and
  shows the stage chip, "Became a client" / "Move back to prospects"
  (`setPartnerCustomerStage`), a back link to its stage's list, and its
  audits under "Audits from public data". `CustomerForm mode="add"` takes
  `stage`. The partner navigation is Prospects, Clients.
- **Tests**: the stage cases in `groundswell-customers.test.ts` and
  `portal.test.tsx`.

### Groundswell: partner-ready prospect runs (2026-10-22)

Owner's choices: partners link nothing for a prospect's audit (New Wave's
shared Composio project runs every scrape); a data source that is missing
mid-run never stops the audit: the reports deliver and name the gap. (Clients
with linked accounts are the next step; see the Groundswell portal plan.)

- **Readiness** (`api/_lib/groundswell/readiness.ts`): `readinessChecks`
  asks every service to answer: the reports bucket, OpenAI (`GET /v1/models`),
  the Composio key, and one check per toolkit the Currents read
  (`TOOLKIT_CHECKS`: ahrefs, scrapecreators, google_maps, googleads, through
  `activeConnection` in `composio.ts`), plus Resend and the Google Ads
  customer id. Details are words for staff, never a value. `readinessSummary`
  gives the verdict (`ready`: every required check; `complete`: every data
  source too). `GET /api/groundswell/run?check=live` returns them; the plain
  GET still only reads the environment. The overview's "Check connections"
  button (`getSetupStatus(true)`) shows each detail and the verdict.
- **Degrade, never fail**: `benchmark` and `deliver_benchmark` are optional
  (no benchmark data at all means three reports and a named gap); the site
  step retries an unreachable website on the first `SITE_ATTEMPTS` calls and
  then goes on with the scan's error recorded; a blocked Instagram profile is
  read once more after `BLOCKED_RETRY_MS`. The maps step keeps Places'
  failure in `detail` (for the admin screen) and the reports carry only
  `PLACES_FALLBACK_NOTE`, so no tool name or quota message is printed.
- **Gaps named** (`gaps.ts`): `gapsFor(outputs, steps)` turns every data
  step without an output into a plain sentence; `reportData` passes them as
  `ReportData.gaps` and the full audit's "Not available this time" lists
  them (`gapsFromMissing` for callers without the step list).
- Step label `deliver_prepare` is "Reports storage" (it was "Drive folder").
- **Tests**: `groundswell-readiness.test.ts`, `groundswell-social.test.ts`,
  the site retry in `groundswell-currents.test.ts`, the gap and partner-safe
  cases in `groundswell-reports.test.ts`, the live route case, the step pins,
  and the overview button. Note for test authors: a function returned from
  `beforeEach` is a cleanup hook to vitest (`beforeEach(() => mock.mockReset())`
  calls the mock after every test).

### Groundswell: Composio connections found by toolkit, not by user id (2026-10-22)

Every Composio step had failed with "no active connection for X under
entity groundswell": the project's accounts were tagged with the user id
Composio's dashboard assigned (`pg-test-…`), not `groundswell`.

- `executeTool` (`composio.ts`) now lists the project's active connected
  accounts for the tool's toolkit (`toolkitOf`: `GOOGLE_MAPS_TEXT_SEARCH` →
  `google_maps`), picks the one under the fixed user id `COMPOSIO_USER_ID`
  (`pg-test-0ff14d6b-e58a-45f1-a053-db132130d54f`, in code; no environment
  variable overrides it, owner's call on 2026-10-22) when there is one
  and otherwise the newest (`connectionFor`, cached per toolkit for the
  function instance), and runs the tool with `connected_account_id`. No
  active account stops the step for good, naming the toolkit and the
  project. The user id is a preference, not a requirement.
- Tests: `src/test/api/groundswell-composio.test.ts`.

### Groundswell: reports stored in the app, visible to their partner and the admin (2026-10-22)

Owner's choices: Supabase Storage in a private bucket; Google Drive dropped
entirely; the admin who sees every report is josh@newwaveitfl.com (an
allow-list), not every signed-in Supabase user.

- **Store** (`api/_lib/groundswell/reportStore.ts`): bucket
  `groundswell-reports` (private, PDFs only), one object per report at
  `<audit id>/<kind>/<file name>`, and one `groundswell_reports` row per
  (audit, kind): `storeReport` (upsert), `reportsFor`, `signedReportUrl`
  (120 s). `safeName` moved here from the deleted `drive.ts`.
- **Delivery** (`delivery.ts`): `deliver_prepare` checks the bucket is
  reachable; each print step stores its PDF; `deliver_finish` marks the
  audit done and no longer writes Drive links (the `*_pdf_url` columns stay
  for audits delivered before). Reports link only to the Groundswell portal
  (`PORTAL_URL`, `portalLink`, `assertPortalOnly`), never to Drive.
- **Access** (`api/groundswell/report.ts`): `GET ?audit=<id>&kind=` answers
  a signed link to the partner whose session queued the audit, or to an
  admin on `GROUNDSWELL_ADMIN_EMAILS` (`adminUser`, `isReportAdmin` in
  `adminKey.ts`; default josh@newwaveitfl.com). Anyone else, and any audit
  the partner does not own, gets 404. Without a kind it lists the audit's
  reports. The partner routes add `reports` (kind, name, pages) to each
  audit (`withReports`).
- **Screens**: the partner customer page and the staff audits screen open
  reports through that route (`partnerReportUrl`, `adminReportUrl`,
  `REPORT_LABELS`); audits with Drive links keep them. The overview names
  the report admins (`report_admins` from `GET /api/groundswell/run`,
  replacing `drive_owner`). Croissance's copy describes the portal.
- **Migration** `20261026120000`: the table (RLS on, no policies) and the
  bucket. `GROUNDSWELL_DRIVE_OWNER` is no longer read.
- **Tests**: `groundswell-report-store.test.ts`,
  `groundswell-report-route.test.ts`; `fakeSupabase` gains `upsert` and a
  storage stand-in; the white-label, reports, ad-copy, benchmark, portal and
  admin tests follow. `groundswell-drive.test.ts` is gone with `drive.ts`.
- **Still to do**: the manual skill (`.claude/skills/groundswell`) and the
  spec still describe Drive delivery.

### Groundswell: the engine picks a benchmark's missing competitors (2026-10-22)

Owner's choices: the Google Places API picks them; only the slots not
entered are filled; one from the local market and one from the
country-wide market.

- **Step** `competitors` (`api/_lib/groundswell/currents/competitors.ts`),
  first in every audit and benchmark, optional. When fewer than two
  competitors were entered: one Places text search finds the business
  (`matchBusiness`) and its category and area; `"<category> near <area>"`
  gives the local pick and `"<category> in the United States"` the
  country-wide one, outside the business's city (`cityOf`). "Top" is the
  most Google reviews, then the higher rating (`pickFrom`); a pick needs a
  website, and never is the business itself, a closed place, an entered
  competitor, or a host already used. Entered competitors stay first. Two
  entered means no Places call. The output records each pick's query,
  rating, reviews and address, and how many places each query returned.
- **Engine**: `StepDefinition.persist(output, audit)` names audit-row fields
  a finished step changes; the worker writes them to `marketing_audits`
  before marking the step done, so the next step's row read sees them
  (`persistCompetitors` writes the competitors only when the step added
  any). A write that fails fails the step.
- **Queueing**: `buildAuditInsert` no longer requires two competitors for a
  benchmark; the admin and partner forms say a blank slot is picked by
  Groundswell. Migration `20261025120000` drops
  `marketing_audits_benchmark_competitors_check`. `STEP_LABELS` gains
  "Top competitors".
- **Tests**: `src/test/api/groundswell-competitors.test.ts`, the persist
  case in `groundswell-engine.test.ts`, and the queue cases in the
  benchmark, partner and customer tests.
- **Not yet**: the reports do not say which competitors were picked and
  why; the step's output holds it. The Places project's daily text-search
  quota (4,000) is shared with every other use of the key.

### Groundswell: review, re-interpret, re-run before delivery (2026-10-21)

Owner's choices: re-read the plan's sources, re-run the plan and add a
reviewer; hold for a person when the passes still disagree; the write-up's
estimates (job value, close rate, margin) stay fixed across passes; audits
and benchmarks both (the competitor pages are not re-read).

- **Package** (`packages/groundswell/src/verify.ts`): `planFigures` (what a
  reader acts on: angle demand, keyword searches and bids, each row's clicks,
  cost per click and 12-month net, the change ranking, fund / test / skip and
  the top three as calls), `compareFigures` (within `verification.tolerance`;
  counts may differ by one; money judged against what is at stake; a figure
  one pass read and the other could not is a disagreement), `findAgreement`
  (the latest pass against every earlier one; the first pass is delivered
  whenever it held up; two later reads that both missed a source never stand
  in for it), and `refreshAngles` (the plan's angles priced from another
  Keyword Planner read). Setup file: `verification.max_review_drops` (0.25,
  New Wave's rule).
- **Steps** (`api/_lib/groundswell/verify.ts`), for rounds 2 to
  `verification.max_rounds` (3) after `adcopy` (audits) or `benchmark`:
  `verify_read_N` (optional) reads Google Maps, Ahrefs, Keyword Planner and
  Instagram again in parallel, only those the first pass read;
  `verify_check_N` re-runs the plan and the search-ad model on it and
  compares. Agreed: one reviewer call (OpenAI) checks every sentence of the
  write-up and a benchmark's; a fix keeps only the data's numbers, anything
  else drops the sentence. When a later read is the one that held up, the
  check's `outputs` carry it with the plan, the ROI model, the ad copy
  (`refitCopy`) and the benchmark scorecard (`scoreTables`) re-run on it.
  Delivery builds from the settled check (`verifiedOutputs` in
  `reportData`). The last round comes from the audit's own step list
  (`StepContext.steps`), and the worker knows rounds up to 5
  (`SUPPORTED_ROUNDS`, `ALL_STEPS`). The ad plan now stores its sorted
  `fixes` so the ranking can be re-run.
- **Hold**: no agreement after the last round, a headline or verdict the
  reviewer could not keep, more than `max_review_drops` dropped, or a
  reviewer that never answered sets `hold`; the engine marks the step done
  and the audit `review` (it falls back to `failed` with "Needs review: …"
  before the migration), so nothing is delivered.
- **Migration** `20261024120000`: `marketing_audits_status_check` gains
  `'review'`.
- **Admin and partners**: `/groundswell/admin/audits` shows "Needs review"
  with each figure that moved (first read against the latest) and what the
  reviewer changed, plus "Deliver anyway" (the first read, reviewed) and "Run
  the checks again" (`POST /api/groundswell/run` with `action`, handled by
  `api/_lib/groundswell/review.ts`); the overview counts them; partners see
  "In review", never the reason.
- **Tests**: `packages/groundswell/test/verify.test.ts`,
  `src/test/api/groundswell-verify.test.ts` (Currents and OpenAI mocked:
  rounds, holds, the reviewer, delivery, answering a held audit), plus hold
  cases in `groundswell-engine.test.ts`, a benchmark case in
  `groundswell-benchmark.test.ts`, and the route, admin, overview and
  partner screens.

### Croissance as a walkthrough; five-item rows centred (2026-10-21)

- **Croissance** (`/social-engineering/croissance`) shows the audit one part
  at a time instead of every table at once: the hero's facts line and a
  second button to the example; an "On this page" row of pill links
  (`nwse-chip`); the five steps as a guided stepper; the Currents as a chip
  explorer, each with where it looks, what it brings back, and, where the
  brewery's audit has a figure, `AuditConnector.example`; the worked example
  as one report viewer (`data-role="sample-viewer"`: findings, return board,
  ad plan, ready-to-run ads, what pays back first, with Back and Next and the
  discovery call at the end) followed by a `CtaStrip`; then the reports,
  growth, questions, and the closing call. New: `components/Tabs.tsx` (the
  WAI-ARIA tabs pattern, three looks in `division.css`, inactive panels under
  the hidden attribute), `CtaStrip` and `PrimaryCta tone="light"` in
  `sections.tsx`, `.nwse-btn-ghost`, `.nwse-btn-navy`, `.nwse-chip`.
  `pages.test.tsx` opens each part before reading it; `Tabs.test.tsx` covers
  the pattern. Notes: "Layout: one part at a time" in
  `docs/social-engineering-division.md`.
- **Five-item grids** (the hub's data points and measures, every service's
  scope) centre their second row under the first (`FIVE_CENTRED_LI`,
  `FIVE_CENTRED_DIV`; `data-centred` on the list). The hub's journey scene
  moved from that grid's sixth cell to beside the band's intro
  (`SectionIntro scene`); `PointGrid` no longer takes a scene.

### Groundswell: the right tool for the job in Maps and the ad libraries (2026-10-21)

The first benchmark run on the live engine showed two Currents relying on
headless-browser scraping where a connected tool now exists. Both keep the
browser read as the fallback, and neither changes an output shape.

- **Maps** (`currents/maps.ts`): `runMaps` asks the Google Places API (text
  search, `GOOGLE_MAPS_TEXT_SEARCH` through Composio) for the business and
  then for rivals in its category near its area (`placesLookup`,
  `toMapsPlace`, `toMapsListing`, `matchBusiness`, `PLACE_FIELDS`). Result
  order is relevance, not the Maps pack, and the `source` string says so.
  When Composio is not set up or Places fails for any reason but a refused
  key (no connection, the shared project's daily quota, an outage), the
  logged-out Maps view is read in the browser as before (`browserLookup`),
  with the reason in `note`. A refused key still stops the step.
- **Ad libraries** (`currents/adsLibrary.ts`): Google's Transparency Center
  is read by domain through `SCRAPECREATORS_LIST_GOOGLE_COMPANY_ADS` (one
  credit, never `get_ad_details`), with no date filter so an empty, complete
  first page is a verified negative and `total_estimate` is the count
  (`googleAdsFromList`). The headless render runs only for domains that call
  could not answer. The spec and the package README say the same.
- **Tests**: `src/test/api/groundswell-maps.test.ts` (new) and the ad-library
  cases in `groundswell-benchmark.test.ts`.
- **Seen on the first live runs, parked**: the maps step's first attempt
  hangs inside the run route's background worker until Vercel's 300 s limit,
  and the 600 s step lease then idles until a cron-started worker reclaims
  it, about ten minutes per audit. The browser path is now the fallback only,
  which should avoid it; if not, shorten the lease or the Maps timeout.

### Admin panel rework, phase 3: "View on site" shows unsaved edits (2026-10-21)

The last phase of the plan Josh approved on 2026-10-21. Every admin "View on
site" link (editor header, the arrow on an open block, sidebar page rows, the
front page) is now `previewUrl(url, anchor?)`: the public page with
`?preview=1` and the block's anchor.

- **`src/lib/preview.ts`**: the admin's `ContentManager` writes each
  section's pending edits to `localStorage` (`nw_preview:<section>`) and a
  BroadcastChannel (`newwave_preview`) whenever the draft moves (`writeDraft`
  does both; a draft restored on load is previewed too; publish and discard
  clear it). `isPreviewMode()` is true for a tab opened with `?preview=1`
  (kept in `sessionStorage` as `nw_preview` until "Exit preview").
- **`useContentWithStatus`**: in preview mode the overlay is laid over the
  saved content and follows the channel; the cache and the CMS only ever
  hold saved content, and a normal visitor's path is unchanged.
- **`PreviewBanner`** (mounted in `App.tsx`): the amber bar with "Back to
  the editor" and "Exit preview".
- **Anchors**: `SectionBlock.anchor` names the public element id the block
  renders in (`hero`, `trust-bar` and `footer` are new ids, the rest
  existed); `sections.test.ts` checks every anchor is an `id="…"` in
  `src/components` or `src/pages`.
- **Tests**: `src/lib/preview.test.tsx` (URL, mode, overlay, the hook in
  and out of preview, the banner), new `ContentManager.test.ts` cases, and
  the pinned hrefs in the admin tests.
### Groundswell: customers (2026-10-21)

PR 2 of the Groundswell portal plan. A customer is now a record of its own
(`groundswell_customers`), and every audit points at one; a partner's
customer list and customer page are built on it. Partners still cannot start
runs (PR 3).

- **Migration** `20261024130000` (renamed from `20261024120000` on 2026-10-22,
  which the review-status migration also carried; Supabase's preview branch
  refused the duplicate): `groundswell_customers` (partner_id, null
  for New Wave's own prospects; name, city, website, Instagram, competitors,
  notes; RLS on, no policies) and `marketing_audits.customer_id`. A `BEFORE
  INSERT` trigger (`groundswell_link_audit_customer`, SECURITY DEFINER)
  finds or creates the customer for any audit inserted without one, so the
  admin queue (an RLS insert by a signed-in user) and the old partner route
  get customers without naming the column; the backfill links every existing
  audit the same way, oldest first. `groundswell_customer_for_audit` has no
  EXECUTE for anon or authenticated. Additive: the customers route answers
  503 until the table exists; nothing else reads the column.
- **Route** `api/groundswell/partner-customers.ts` (partner session): GET
  lists the partner's customers, most recent activity first, each with its
  newest audit (`latest`), `last_reports_at` and `audit_count`; `?id=`
  returns one with all of its audits (Drive links; never error text or ids
  of other things). POST adds a customer and queues its first audit (audit
  or benchmark, optional logo and colour; the customer is removed again if
  the audit cannot be queued). PUT `?id=` edits the details; queued audits
  keep theirs. `buildCustomerInsert` in `groundswellValidation.ts` is the
  audit checks without the per-run fields. `partner-audits.ts` stays.
- **Pages** (`src/groundswell/pages/`): `GroundswellCustomersPage` is a
  table (business, city, status chip, last reports; a search box from four
  customers) with "Add a customer" as the one primary action, the empty
  state, and the branding panel below; `GroundswellCustomerPage`
  (`/groundswell/customers/:id`, noindex) shows the details with Edit in
  place and each audit as a card with its Drive links. `CustomerForm` is the
  shared add/edit form (add queues the first audit and carries the privacy
  notice); `customerStatus.ts` holds the status labels (Not started,
  Waiting to start, Running, Reports ready, Needs attention, In review).
- **Tests**: `src/test/api/groundswell-customers.test.ts` (`fakeSupabase`
  can now simulate a missing table, `['*']`), and the customer cases in
  `src/groundswell/portal.test.tsx`.

### Groundswell: white-label reports for partners (2026-10-21)

Owner's choices: full white-label; the client keeps its colours and logo, the
partner's logo and name sit with "Prepared by"; branding is set in the
partner portal and by admins; logos are https links (no uploads).

- **Migration** `20261023120000` (additive, nullable):
  `groundswell_partners.display_name` / `logo_url` (the name and logo a
  partner's reports carry; the company when unset), and
  `marketing_audits.brand_logo_url` / `brand_color` (a business's own logo
  and colour, when its website's are wrong). Code reads them only where they
  exist (42703 fallbacks), so it runs before or after the migration.
- **Engine**: `loadBranding` (`api/_lib/groundswell/branding.ts`) reads an
  audit's partner and overrides when a step is claimed (`AuditRow.branding`).
  Only a missing column falls back; any other read error fails the step, so a
  partner's report is never printed as New Wave's.
- **Reports**: `preparerFor` / `Preparer` ("Prepared by <partner>", its logo
  on every cover) in all four PDFs, and `ownWording`, a last pass over a
  partner's HTML: "New Wave's estimate" becomes "our estimate", any other
  New Wave, Groundswell or Croissance name becomes the partner's. A test
  renders every report for a partner and fails on any of those names.
  `brandFrom` takes the queued colour and logo first (the colour still has
  to carry text at 4.5:1).
- **Drive**: a partner's audits go to `Partners/<company> (<id>)/<Business>`,
  never a link-shared business folder a same-named New Wave customer (or
  another partner's client) might have. Drive still shows the owner's account
  to viewers.
- **Portal and admin**: "Your branding" on the partner dashboard
  (`api/groundswell/partner-branding.ts`, GET/PUT), a Branding editor per
  partner at `/admin/groundswell/partners` (PATCH `action: 'branding'`), and
  an optional logo and colour on both queue forms. Shared checks:
  `normalizeLogoUrl` (https, public host, ≤ 500), `normalizeBrandColor`,
  `buildPartnerBranding` (`src/lib/groundswellValidation.ts`).
- **Tests**: `src/test/api/groundswell-white-label.test.ts` (wording, every
  report, overrides, loading, Drive folder, printing), plus branding cases in
  `groundswell-partners.test.ts`, `groundswell-benchmark.test.ts`,
  `partners.test.tsx` and `src/lib/groundswell.test.ts`;
  `fakeSupabase` can now simulate a column a migration has not added.

### Groundswell portal at /groundswell (2026-10-21)

Groundswell has its own address, newwaveitfl.com/groundswell, for partners
and New Wave staff (plan: the "Groundswell portal design plan" doc; this is
PR 1 of 4, the address and the shell; customers, partner-run audits and
polish follow). Code: `src/groundswell/`.

- **Pages**: `/groundswell` is the sign-in (partner email and password,
  reset link, a "New Wave staff sign-in" link). It is a static New Wave IT
  route (`IT_PAGE_META['/groundswell']`, prerendered, in the sitemap) whose
  code loads on demand (`src/pages/GroundswellSignInPage.tsx` wraps the lazy
  page). `/groundswell/customers` is the partner app (the old dashboard:
  add a customer, see your own audits and Drive links), `/set-password` is
  where invite and reset links land, and `/groundswell/admin` (+ `/audits`,
  `/partners`) is the staff section behind the content admin's Supabase
  sign-in (`AdminGuard` now takes `title`/`subtitle`). Everything but the
  sign-in is noindex, outside the sitemap and the prerender.
- **Shell** (`GroundswellShell.tsx`, `groundswell.css`, scoped to
  `.gs-root`): top bar, left nav on desktop and tabs on phones, light
  surfaces with the division's amber accent; `GroundswellFrame` wraps the
  pages shown before sign-in. The three staff screens moved from
  `src/admin/groundswell/` to `src/groundswell/admin/` and were restyled to
  it; the content admin's sidebar keeps one "Open Groundswell" link.
- **Old addresses**: `/social-engineering/croissance/partners{,/dashboard,
  /set-password}` and `/admin/groundswell{,/*}` redirect permanently in
  `vercel.json` (the query string, so an old invite token, is kept) and
  client-side in `App.tsx`. Invite and reset emails now link to
  `/groundswell/set-password` (`PARTNER_BASE_PATH` in
  `api/_lib/groundswell/partners.ts`). The division lost its partner page,
  content, SEO entry and preload mapping.
- **Tests**: `src/groundswell/portal.test.tsx` (sign-in, customers, set
  password, the shell, the redirects) and the moved admin tests; updated
  pins in `it-prerender` (32 routes), `division-integration`,
  `FormPrivacyNotice`, and the partner API test.

### Admin panel rework, phase 2: one editor for every section (2026-10-21)

Phase 2 of the plan Josh approved on 2026-10-21 (phase 1, the sidebar, is
below). Every `site_content` editor is now one screen; the stored shapes
are unchanged (`sections.test.ts` pins them), and the public site reads
nothing new.

- **Descriptors** (`src/admin/sections/descriptors.ts`, types in
  `types.ts`): one `SectionDescriptor` per section (hero, trustbar,
  services, whyus, about, contact, footer, pricing, status,
  services-categories, services-detail, threats-detail): its public URL and
  its blocks, each a list of fields. Scalar kinds: text, textarea, number,
  color, select, checkbox, strings (JSON array of strings). `list` fields
  hold items with their own fields, a `titleKey` for the row, `newItem`, and
  `defaults` (the site's built-in items). The footer gained its three social
  URL fields, which `Footer.tsx` already read.
- **`SectionPage`** (`src/admin/SectionPage.tsx`) renders a descriptor:
  `BlockCard`s (collapsed with a preview and a field count, one open at a
  time unless pinned, an amber dot while unsaved), `FieldInput` (the one
  field set), and `ListRows` (rows with move, duplicate, delete, drag; a
  side-panel `ItemPanel` to edit one; "Start from the site's defaults" when
  empty). A stored list that cannot be parsed is shown raw and left alone
  (`parseList` in `sections/listValue.ts`). `?field=<key>` opens the block
  and focuses the input; the sidebar search's "Fields" group
  (`searchAdminFields` in `adminNav.ts`) links there.
- **`ContentManager`**: `loadSection` records each section's newest
  `updated_at`; `publishChanges` refuses with `StaleSectionError` when a
  pending section's rows changed since (the layout confirms, then
  `{ force: true }`), then writes the public cache and the
  BroadcastChannel for each change, so the live site no longer waits for
  the 30 s poll. Pending edits are kept in sessionStorage (`nw_admin_draft`)
  and restored on load; the layout warns before unloading with unsaved
  edits. State updates replace objects rather than mutate them.
- **Removed**: the twelve editors in `src/admin/editors/` except
  `PricingUnitsEditor`, plus `SectionEditor`, `FormSection`, and
  `CardListEditor`. The routes in `App.tsx` point at `SectionPage`.
- **Tests**: `sections.test.ts` (every key the public site reads has a
  field; stored shapes; nav reachability; `parseList`; field search),
  `ContentManager.test.ts` (draft, stale save, cache and channel),
  `SectionPage.test.tsx`. Docs: `docs/admin-guide.md` ("Editing content",
  "Adding an editor"); `docs/editor-migration-guide.md` is closed out.

### Admin panel rework, phase 1: one sidebar, organised by site page (2026-10-21)

From the plan Josh approved on 2026-10-21 (Claude Doc "New Wave admin panel
rework plan"). Phase 1 is navigation only; the page-first editors (collapsed
block cards, list rows, every editor on `ContentManager`) and the "View on
site" preview are phases 2 and 3.

- **One admin, one sidebar** (`AdminLayout.tsx`, model in `adminNav.ts`):
  Site pages (one collapsible row per public page, its block editors beneath
  in page order, plus a "View on site" link), Blog, SEO, Groundswell
  (unchanged; the partner portal thread owns it). A search box filters
  entries by label, page, and `keywords` (field names); open rows are
  remembered in localStorage (`nw_admin_open_pages`). The `PublishBar` now
  lives in the layout, on every editor, shown only while something is
  unsaved or a save is in flight, with Discard always available.
- **Removed**: `UnifiedAdminDashboard`, `SidebarNavigation` (its groups,
  the deleted Testimonials entry, and ten "not yet implemented" screens),
  and the legacy `AdminDashboard`. `/admin/unified` redirects to
  `/admin/blog`, `/admin/legacy` to `/admin`.
- **New routes**: `/admin/blog` (`blog/BlogPage.tsx`: the post list, a
  post's editor in place, Generate with an inline notice instead of
  `alert`) and `/admin/blog/settings`. `/admin` is `AdminHome.tsx`: a card
  per site page with its editors and the newest `site_content.updated_at`
  (`adminHomeData.ts`), and the Groundswell queue count.
- `ContentManager` no longer preloads `navbar` (nothing reads it).
- **Tests**: `adminNav.test.ts` (every entry is an App.tsx route; every
  section the public site reads has an editor; no placeholder screens),
  `AdminLayout.test.tsx`, `AdminHome.test.tsx`. Adding an editor: see
  "Adding an editor" in `docs/admin-guide.md`.

### Groundswell: ad copy for the rows the ad plan runs (2026-10-21)

- **Package** (`packages/groundswell/src/adcopy.ts`): `copyTargets` (one ad
  per angle and platform the plan funds or tests, funded first, at most
  `COPY_LIMIT` 8) and `checkCopy`, which holds written copy to the format:
  each line within the platform's limit, no claim from `unsupported_claims`
  (owner's choice: never, even with proof), no number the caller rejects,
  repeats and unknown fields dropped; a search ad's targeting is its Keyword
  Planner keywords; the rest must pass `templateProblems`, or the row is
  listed as not written with the reason.
- **Step** `adcopy` (`api/_lib/groundswell/adcopy.ts`), optional, after
  `adplan` in audits and benchmarks. One OpenAI call from the business's own
  facts only (`copyFacts`: its website's title, description and headings, its
  Google listing, its Instagram bio; never a competitor); the number guard
  allows only numbers in what the model was sent. No plan, or no row the plan
  runs, skips it.
- **Reports** (owner's choice: the full audit only): "11 · Ad copy, ready to
  paste" after the ad plan, field by field with each limit, then the rows not
  written; Sources becomes 12. Slides (12) and the summary are unchanged; an
  audit without the step's output reads as before.
- **Tests**: `packages/groundswell/test/adcopy.test.ts` (the brewery's plan
  and hand-written ads) and `src/test/api/groundswell-adcopy.test.ts` (the
  step with OpenAI mocked, the audit section, printing).

### Groundswell: `social_depth` current for the competitor benchmark (2026-10-21)

First step of the benchmark workflow in `docs/groundswell-competitor-benchmark.md`
(#114). Merged into the competitor benchmark below: the rules live once, in
`packages/groundswell/src/benchmark/engagement.ts`, and
`api/_lib/groundswell/currents/socialDepth.ts` is the step that fetches the
pages and maps them (`mediaList`, `toRawItem`).

- **Rules** (the spec as #114 updated it): dedupe on time + caption, the copy
  with plays kept; a feed post with a newer one after it is pinned and left
  out of cadence; both passes of the hidden-likes rule (the median over
  likes above 5); cadence over items under 14 days old; reels per week over
  the days the reels page spans (at least 7); plays for reels and videos only.
- **Tests** `src/test/api/groundswell-social-depth.test.ts` (ported to the
  package), pinned to the anonymised fixtures in
  `src/test/api/fixtures/groundswell-benchmark/` (`expected.json` records the
  rules as implemented).

### Social Engineering repositioned as a national growth division (2026-10-21)

Every `/social-engineering` page now describes what the business is: a
national, remote-first growth division for small businesses, built on data,
integrations, and smart advertising. No division page names a home market
(`pages.test.tsx`, "positions the division nationally"); the footer's
address and the Customers page's locations are facts and stay.
Full notes: "Positioning (2026-10-21)" in `docs/social-engineering-division.md`.

- **Copy**: `content/hub.ts` and the six service files were rewritten. The
  six service URLs are unchanged; three labels changed (Marketing → "Smart
  advertising", Integration → "Integrations & data", Digital oversight →
  "Analytics & oversight"). The hub's method is Audit → Plan → Build and run,
  its roadmap is the first 90 days (foundation, demand, scale) with a
  weekly/monthly/quarterly cadence, and `DIVISION_DESCRIPTOR` is
  "Data · Integrations · Smart advertising". `seo.ts` serves the United
  States (`DIVISION_SERVICE_AREA`). The IT Navbar's division blurb and the IT
  Footer link ("Growth Marketing & Advertising") follow.
- **Content model** (`types.ts`): `DivisionPillar`, `DivisionGlance`;
  services carry `pillar`, `glance` (four facts), and `outcomes` (three);
  the hub carries `pillars`, `cadence`, and `industries`. No numbers in any
  of them (tested).
- **Layout** (`components/sections.tsx`): `PillarCards`, `GlanceStrip`,
  `OutcomeList`, `PillarStrip`, `ChipList`, `CadenceRow`, `Band size="compact"`,
  the hero's `facts` line and amber-glow ground. The hub's intro shows the
  growth loop (`components/GrowthLoop.tsx` + `growthLoop.ts`, a static
  decorative SVG) in place of the brand mark; service pages open with the
  glance strip, then outcomes, scope, steps, deliverables, where it fits,
  FAQ, related, CTA.
- **Surfaces and colour roles** (same day, design pass): each pillar has a
  colour (`components/pillarStyle.ts`: Signal Cyan data, Continuity Green
  integrations, Lure Amber smart advertising; Tide Blue for the rest, and
  `accentAt(index)` cycles them), and the pages use five surfaces beside the
  hairline card: tinted panels (`nwse-tint nwse-tint-*`), soft tiles
  (`nwse-soft`, on Cloud White bands), glass tiles (`nwse-glass`, on dark
  bands), the stepper rail (`nwse-stepper`, steps without cards from 768px),
  and capped cards. `Band` takes `tone="dark" | "navy"` and renders
  `DarkCurrents` itself; the hub has four dark sections (hero, pillars,
  metrics, CTA) and the service pages open on a navy glance strip. Icon
  tiles take `nwse-icon-cyan|green|tide` and `nwse-icon-on-dark`. Text on a
  tint is navy, slate, or amber-deep, never Tide Blue; labels on dark are
  amber, cyan, or green. The `data-markers="node"` timeline rules are gone
  (steps always have a marker tile). Full notes: "Surfaces and colour roles"
  in `docs/social-engineering-division.md`.
- **Icons**: three `pillar-*` icons in a new `pillars` group (38 icons; the
  kit's SVG files are still to be added by its owner).
- **Tests**: new cases in `pages.test.tsx` and `icons.test.ts`; updated
  pins in `responsive.test.tsx`, `motion.test.tsx`, and the discovery-call
  description in `pages.test.tsx`.

### Groundswell: competitor benchmark (2026-10-22)

From the spec in PR #110 (`docs/groundswell-competitor-benchmark.md`). A
second audit kind, `benchmark`: the audit plus a comparison with the first
two competitors entered, and a fourth PDF.

- **Package** (`packages/groundswell/src/benchmark/`, the resellable part):
  engagement (dedupe, pinned, hidden likes, comment-to-DM prompts), ad
  evidence (verified negative vs unknown, never spend), pricing extraction and
  `checkLadder`, authority (press list, owned channels, credentials by the
  industry's licence words), and the scorecard with gaps and levers. Setup
  file: a `benchmark` section; industry profiles gain `licences` and
  `do_not_copy`.
- **Engine** (`BENCHMARK_STEPS` in `steps.ts`): after `adplan` (they read its
  industry profile), `social_depth`, `ads_library`, `pricing` and
  `authority` (optional), then `benchmark` (scorecard in code, one guarded
  write-up call; the industry's do-not-copy rules always included) and
  `deliver_benchmark` before the slides. Audits keep `STEPS` unchanged; the
  worker knows every step (`ALL_STEPS`). Pricing makes one extra model call to
  sort offers, held to the prices found. Accounts: `benchmarkAccounts.ts`.
- **Reports**: `reportsBenchmark.ts` (Letter, no links: scorecard,
  engagement, ads, pricing, differences, do not copy, plan and targets, three
  appendices); the slides gain `benchmark_scorecard` and `benchmark_plan`; the
  summary an "Against your competitors" band. `deliver_finish` shares and
  saves `benchmark_pdf_url` only when that file exists.
- **Migration** `20261022120000`: `kind` ('audit' | 'benchmark', two
  competitors required), `benchmark_pdf_url` (Drive only, null on admin
  inserts), and `start_queued_audits(step_names, max_audits,
  benchmark_step_names DEFAULT NULL)` replacing the two-argument function, so
  old two-argument calls still work. The code reads and writes the new columns
  only where they exist, and `startQueuedAudits` falls back to the old call.
- **Admin and partners**: a "Benchmark against the top 2 competitors" switch
  on both queue forms (`buildAuditInsert` needs two competitors and sends
  `kind` only for a benchmark), a Benchmark badge and link, and a benchmark
  count on the overview.
- **Tests**: `packages/groundswell/test/benchmark.test.ts`,
  `src/test/api/groundswell-benchmark.test.ts` (made-up accounts; prints the
  PDF, 13 slides, one-page summary), plus partner, admin and route cases.
- **Real-session fixtures** (`src/test/api/fixtures/groundswell-benchmark/`,
  anonymised: two fictional accounts, every date, count and price kept;
  `groundswell-benchmark-fixtures.test.ts`): the rules reproduce that by-hand
  session's figures, ad statuses, prices and leaders, except where its own
  numbers do not follow from its data (the test's `DIFFERS` and
  `LEADERS_DIFFER` say why). Engagement matches it exactly under the spec's
  rules as #114 updated them (see the `social_depth` entry above).

### Groundswell: the ad plan and change ranking in the live audits (2026-10-21)

- **Step** `adplan` (`api/_lib/groundswell/adplan.ts`), after `model`,
  optional. One planner call (OpenAI) picks the industry profile, groups the
  Keyword Planner searches into at most four angles, and sorts the
  write-up's fixes into the setup file's `effort` types. `checkPlan` holds it
  to the data: only keywords Keyword Planner returned, each in one angle; no
  "best" in angle names; no sentence with a number not in the data; unknown
  industries become `general`; if no angle survives, the largest searches
  become one. Angle values are the write-up's labelled estimates;
  incrementality comes from Ahrefs ranks. Then `planAudit`
  (`packages/groundswell/src/audit.ts`) builds the plan, the ranking and today
  against the plan. No keyword demand skips the step.
- **Reports** (owner's choice: replace): with the step's output, the full
  audit's return becomes "What pays back first" (today vs the plan, every
  change ranked) and "The ad plan" (angles, rows, stop-losses, platform
  rules, sources); the slides gain an ad plan slide (12); the summary shows
  the top three changes. The ad plan's net is before team time and the
  ranking's after; the headers say so. Without the output (a skipped step,
  or an audit started before this deploy) the reports keep the single
  search-ad model. The write-up prompt no longer picks ad platforms or
  budgets, so it cannot contradict the plan.
- **Setup file**: `impact.seo_target` (positions [10, 6, 4], New Wave's
  estimate) and two effort types, `site_fix` and `social_posts` (New Wave's
  estimates; edit them to match the team).
- **Tests**: `src/test/api/groundswell-adplan.test.ts`, plan cases in
  `groundswell-reports.test.ts` (12 slides, one-page summary), and
  `packages/groundswell/test/audit.test.ts`.

### Groundswell package: setup file, ad plan, templates (2026-10-21)

Groundswell is the engine; Croissance is the data it produces. The part of
the engine that does not depend on New Wave lives in `packages/groundswell/`
(its README has the process, the model, and the roadmap), so it can become
its own app.

- **Setup file** `groundswell.config.ts`: every published figure with its
  source, link and edition (LocaliQ 2026 Google and Meta benchmarks by
  industry, Lebesgue 2026 TikTok, ZenABM 2026 LinkedIn; Reddit has no credible
  benchmark and is "not modeled"), official ad-format limits, alcohol rules
  (Reddit and TikTok need a sales team, so self-serve is ruled out), platform
  minimum budgets, scenario rules, tiers, and verification tolerances.
  `industries.ts` holds the industry profiles. `validateConfig` lists every
  problem at once.
- **Ad plan** (`src/adplan.ts`): every angle on every platform its industry
  allows, low / medium / high, ranked by return, with cost-per-click, clicks
  and return tiers, a fund / test / skip call, conditions, and a stop-loss.
  Social leads use the published cost per lead. An angle without a published
  price shows cost and clicks only ("not modeled"); a platform without a
  benchmark is listed, never guessed.
- **Templates** (`src/templates.ts`): field counts, character limits, and New
  Wave's rule against unproven "best" / "#1" claims (stricter than Google's
  current policy; matches TikTok's).
- **Use case** `examples/uncommon-path-brewing.ts`: real Broward County
  Keyword Planner demand and bids and published prices; its plan is pinned by
  `test/upb-usecase.test.ts` and shown on Croissance ("Win the searches you
  can own"), computed at build time, never typed into copy.
- **Change ranking** (`src/changes.ts`): every recommended change (ads, SEO,
  website, Google profile, reviews, listings) costed in team hours (setup
  file `team.hourly_cost` $75, set by the owner; `effort` estimates) plus
  spend, modeled on published curves (AWR 2026 organic CTR, First Page Sage
  2026 local pack) or "not modeled" with its reason, ranked by benefit per
  dollar, and `compareWithToday` (today vs the plan). Croissance shows the
  brewery's ranking ("What pays back first").
- `tsconfig.app.json` type-checks `packages/`. Next (README roadmap): the
  `adplan` and change ranking in the live engine and reports, verification,
  the planner agent and connectors, white-label branding for partners and
  their sub-clients.

### Groundswell section, internal rename, and the Croissance partner portal (2026-10-21)

- **Rename**: everything internal is Groundswell. Admin:
  `/admin/groundswell` (`src/admin/groundswell/`; `/admin/audits` redirects
  to `/admin/groundswell/audits`). API: `api/groundswell/run.ts` and
  `worker.ts` (`/api/audits/run` and `/api/audits/worker` still rewrite there,
  after `/api/(.*)`, like `/api/blog/:id`). Client: `src/lib/groundswell.ts`,
  with the pure input checks in `src/lib/groundswellValidation.ts` (the
  partner API imports those). Skill: `.claude/skills/groundswell` (the manual
  path). Tables keep their names (`marketing_audits`, `marketing_audit_steps`).
  Croissance stays the public name for the audit.
- **Admin section**: a "Groundswell" group in the sidebar with Overview
  (setup checklist from `GET /api/groundswell/run`: variable names and
  whether they are set, never values; audit counts; partner summary), Audits
  (the queue; partner submissions say "via <company>"), and Partners
  (invite, resend invite or reset link, turn off/on).
- **Partner portal**: `/social-engineering/croissance/partners` (prerendered,
  in the sitemap, footer link "Partner portal") is the sign-in page for
  partners: outside agencies and resellers. Signed in, `/dashboard` lets
  them queue businesses and see only their own audits with Drive links;
  `/set-password` is where invite and reset links land. Both are noindex
  and not prerendered.
- **Partner auth is not Supabase Auth.** Any signed-in Supabase user is an
  admin here (`requireAdmin`, the `authenticated` RLS policies), so partners
  live in `groundswell_partners` (migration `20261021140000`) with scrypt
  password hashes, `groundswell_partner_sessions` (12-hour bearer tokens,
  SHA-256 digests only, kept in sessionStorage like the support portal), and
  `groundswell_partner_tokens` (single-use invite links for 7 days, reset
  links for 1 hour). The three tables have RLS on and no policies: only the
  service role reads them. Routes: `api/groundswell/partner-auth.ts`
  (sign-in, sign-out, set-password, forgot-password: the same answer whether
  or not the account exists), `partner-audits.ts` (scoped to the partner;
  no internal error text), and `partners.ts` (admin only). Sign-in is
  rate-limited per IP and per email (in memory). Emails go through Resend
  (`RESEND_API_KEY`); when one fails, the admin screen shows the link once to
  pass on by hand. `marketing_audits.partner_id` records who submitted.
- **Migration** `20261021140000` also re-points the `groundswell-worker` cron
  at `/api/groundswell/worker` and adds a daily cleanup of expired sessions
  and links.
- **Tests**: `src/test/api/groundswell-partners.test.ts` (with
  `fixtures/fakeSupabase.ts`), `src/divisions/socialEngineering/partners.test.tsx`,
  `src/admin/groundswell/GroundswellAdmin.test.tsx`, plus the division
  integration, footer, and privacy-notice lists.

### Groundswell: audits run on the site, not a Claude routine (2026-10-21)

The marketing audit now runs entirely on Vercel functions and Supabase.
Code: `api/_lib/groundswell/`.

- **Steps** (`steps.ts`), in order: site, maps, search, keywords, social,
  ads (the Currents; all but site are optional), model, then five delivery
  steps. Each audit gets one `marketing_audit_steps` row per step
  (migration `20261021120000`; applied to production on 2026-10-21,
  recorded there as version `20261021023209`).
- **Engine** (`engine.ts`): `start_queued_audits` gives queued audits their
  steps; `claim_next_audit_step` (SKIP LOCKED, 600 s lease) hands out the
  next runnable step. A failed step retries up to 3 times; then an optional
  one is skipped and a required one fails the audit. `PermanentStepError`
  skips the retries (missing setup, bad input, a Google check page).
- **Routes**: `api/groundswell/run.ts` (the admin button, `requireAdmin`) starts
  up to 3 queued audits and runs the worker after answering (`waitUntil`).
  `api/groundswell/worker.ts` is the heartbeat pg_cron posts to every minute while
  an audit is running (Vault `blog_admin_api_key` as `x-admin-key`). Both
  have `maxDuration: 300` (`FUNCTION_SECONDS`) and ship
  `@sparticuz/chromium` and the Inter font via `includeFiles`.
- **Currents**: Site fetches HTML (no browser); Maps reads Google Places
  through Composio and, when that fails, scrapes the logged-out Google Maps
  view with puppeteer-core, stopping at any consent or traffic check (see
  "Right tool for the job", 2026-10-21); Search (Ahrefs), Keywords (Keyword
  Planner), Social (ScrapeCreators) and Ads (site tags + Ahrefs paid pages)
  go through the Composio REST API (`composio.ts`).
- **Model** (`model.ts`): one OpenAI JSON call (`GROUNDSWELL_OPENAI_MODEL`,
  default `gpt-4o`) writes the findings. Any sentence quoting a number that
  is not in the gathered data gets one repair call and is then dropped.
  ROI (`roi.ts`, a tested port of `roi_model.py`): demand and CPC from
  Keyword Planner, CTR/CVR from `BENCHMARKS` (LocaliQ 2025), ticket, close
  rate and margin as labelled estimates.
- **Delivery**: `reports.ts` builds the audit (Letter), 11 slides
  (1920×1080) and a one-page summary in the client's colours and logo
  (`brand.ts`), `render.ts` prints them (page count and links read back;
  every link must be Google Drive), and `drive.ts` uploads them in link order
  to `Customers/<Business>/` as `GROUNDSWELL_DRIVE_OWNER`
  (josh@newwaveitfl.com), shares them anyone-with-the-link as viewer,
  verifies, and writes the links back. File names carry the date.
- **Admin**: `/admin/groundswell/audits` shows each running or failed audit's steps.
- **Setup** (Vercel): `COMPOSIO_API_KEY` from a Composio Platform project
  with Google Maps, Google Ads, ScrapeCreators and Ahrefs connected (under
  any user id; `pg-test-0ff14d6b-…`, fixed in `composio.ts`, is preferred); `OPENAI_API_KEY` and the
  Supabase service role as before. Optional: `GOOGLE_ADS_CUSTOMER_ID`,
  `GROUNDSWELL_GEO_TARGETS`. Without the required ones the run route
  answers 503. `AUDIT_ROUTINE_ID`/`AUDIT_ROUTINE_TOKEN` are no longer read.
- **Tests**: `src/test/api/groundswell-*.test.ts` (routes: `groundswell-routes.test.ts`);
  the printing test runs when Chromium is at `CHROMIUM_PATH` or
  `/opt/pw-browsers/chromium`.
### Marketing audit fixes on the New Wave IT site (2026-10-21)

From the New Wave IT marketing audit (Drive: Customers/New Wave IT).

- **Phone**: the real number is (561) 564-1846 (the Google Business Profile's).
  Production CMS rows `contact.phone`, `footer.phone`, and `hero.phone`
  (`+15615641846`) were updated directly; code fallbacks in `Footer`/`Contact`,
  the `index.html` LocalBusiness `telephone`, and the three email templates in
  `api/` now use it. Form input placeholders keep the fictional 555 sample.
- **Badges**: only documented partnerships are claimed: Huntress, Microsoft,
  and Cisco partner (no SOC 2 Type II, "Microsoft Gold", "Cisco Premier",
  CompTIA, or "HIPAA Compliant"). CMS `trustbar.items` and
  `whyus.feature_cards` were updated to match the code defaults. The
  cybersecurity hero lists compliance work ("HIPAA readiness", "SOC 2 audit
  prep"), not certifications.
- **Landing pages**: `/it-support-fort-lauderdale` and
  `/managed-it-services-fort-lauderdale` (`ITSupportFortLauderdalePage`,
  `ManagedITFortLauderdalePage`, built on `ServiceCategoryPage`), in
  `IT_PAGE_META`, `vercel.json`, the sitemap, and the footer. They state only
  claims the site already makes (published prices, address, partners). The
  `/service-category/managed-it-services` title no longer repeats "Fort
  Lauderdale" so the two pages do not compete.
- **Luxury and Cellular DAS**: off the home page and the Navbar's industry
  menu; still live, listed under "Other specialties" on `/services` only
  (`Services showOtherSpecialties`).
- **Tracking** (`src/lib/analytics.ts`): GA4 and Google Ads conversion tags
  load only when `VITE_GA4_ID` / `VITE_GADS_ID` are set at build time, and
  never in a browser sending Global Privacy Control or Do Not Track. Leads
  (`generate_lead`, plus an Ads conversion with `VITE_GADS_LEAD_LABEL`) fire on
  contact, quote, and pricing form success and on any `tel:` link tap. The CSP
  allows Google's tag hosts (`frame-src` now `td.doubleclick.net` and
  `www.googletagmanager.com` instead of `'none'`). The Cookie and Privacy
  Policies read the same flags, so without IDs they still say there is no
  analytics cookie; with IDs they list `_ga`/`_gcl_*` and the GPC/DNT
  behavior (`LegalPagesTracking.test.tsx`). Re-scan the live site and update
  `COOKIE_INVENTORY_REVIEWED` after setting the IDs.
- **No unverified figures** (owner's call, until real numbers exist): the
  home stats band (`Stats.tsx`) and the cybersecurity "By the Numbers" section
  (`SecurityStats.tsx`) are deleted; the hero's stats are word-based (24/7,
  Local, Flat-rate) in code and CMS `hero.stats`; the cybersecurity card, About
  badge, footer tagline, trust bar heading, Why Us proof points, and the
  `/why-us`, `/about`, and live-support descriptions no longer state client
  counts, years, endpoints, uptime, or response times. Prices and "24/7" stay.

### Croissance page: the audit, its Groundswell engine (2026-10-20)

`/social-engineering/croissance` explains the audit to prospects under
public names: **Croissance** (the audit; French for growth), the
**Groundswell** engine and its six **Currents** (Search,
Maps, Social, Site, Ads, Delivery), one per kind of public data. Sections:
the Currents and the audit's ground rules, the five steps (queue, research,
model, build, deliver), the three reports, example data, how the audit grows
with the client's business and team, FAQs. Copy:
`content/croissance.ts`; keep it in step with
`.claude/skills/groundswell`. The example is Uncommon Path Brewing's real
audit (October 21, 2026), shown with the owner's permission: its summary's
findings and its return board, copied from the PDFs in Drive. Update it only
from a newer audit of the same business.
Linked from the division header (desktop row and phone sheet) and footer. Wired through every point of
the division's "Adding a page" checklist. The admin queue, skill, and table
keep the internal "marketing audit" name.

### Marketing audit queue and skill (2026-10-20)

Superseded in part: audits now run on Groundswell, the queue lives at
`/admin/groundswell/audits`, and the skill is `.claude/skills/groundswell`
(a manual path). See the two Groundswell entries above.

NW Social Engineering prospect audits, queued from the admin site and run on
demand by a Claude Code routine.

- **Queue**: `/admin/audits` (`src/admin/audits/MarketingAudits.tsx`,
  `src/lib/marketingAudits.ts`) adds a business by website and/or Instagram
  with optional competitors. "Add competitor" on an existing request
  re-queues it with the new competitor (`requeue_marketing_audit`, which
  raises while the audit is running). The screen shows only Google Drive
  links.
- **Run on demand**: "Run queued audits now" posts to `api/audits/run.ts`
  (`requireAdmin`), which fires the routine's API trigger once per queued
  row, at most `MAX_RUNS_PER_CLICK` (3). Each run claims a row with
  `FOR UPDATE SKIP LOCKED`, so parallel runs never share one, and a spare
  run stops quietly. The routine has no schedule. Vercel needs
  `AUDIT_ROUTINE_ID` (`trig_…`) and `AUDIT_ROUTINE_TOKEN` (shown once when
  the API trigger is created on claude.ai); without them the route answers
  503. The page re-reads the queue every 30 seconds while anything is
  queued or running. "Queue again" and "Add and queue again" only re-queue.
- **Table**: migration `20261020120000` creates `marketing_audits`.
  Admins (authenticated) can read, insert queued rows without links, and
  delete; only the service role updates rows. Every report-link column has
  a CHECK requiring `https://drive.google.com/`. Applied to production on
  2026-10-20 (recorded there as version `20261020165444`).
- **Skill**: `.claude/skills/marketing-audit/` (SKILL.md, references, and
  scripts). It claims the oldest queued row, researches from public data,
  models ROI (fee-neutral: only ad spend is new money), and builds three
  client-branded PDFs: summary, slides, and full audit. It uploads them to
  josh@newwaveitfl.com's Drive under `Customers/<Business>/`, shared
  anyone-with-the-link as viewer, and writes the links back.
  `check_links.py` fails any report with a non-Drive link.
  - **Drive upload**: Drive file ids are reserved first (`generateIds`), so
    every link is final before anything is built. Files reach Composio's
    sandbox only as tool-call text, so `pack_for_workbench.py` sends the
    built sources in checksummed base64 pieces. `workbench_render.py`
    prints them there with `render_pdf.cjs`'s settings, and they upload
    under the reserved ids (`references/drive-publishing.md`).
  - The Node scripts are `.cjs` with their own `package.json`
    (playwright-core only; `npm ci --prefix` the scripts folder). They use
    the container's Chromium.
  - `examples/sample/` is a made-up business that runs the whole chain.
  - Real prospect research never goes in the repo.

### Dead CSP entries removed (2026-10-15)

`vercel.json` no longer allows `https://stream.mux.com` in `connect-src` or
`media-src`: nothing used it. The unused `src/lib/useHlsVideo.ts` hook and
the `hls.js` dependency it imported are gone with it. `Permissions-Policy`
now sets `geolocation=()`, since nothing calls `navigator.geolocation`. The
only remote hosts the CSP still names are Vercel Analytics, Google Fonts,
Supabase, and Pexels (the homepage video), matching the Cookie Policy.

### Cookie and privacy policies matched to the live site (2026-10-15)

A legal review of the Cookie Policy, Privacy Policy, and Terms against what
`www.newwaveitfl.com` actually loads (headless-browser scan plus source).
Findings and the law applied: `docs/legal-compliance-review-2026-10-15.md`.

- **Cookie Policy** (`CookiePolicyPage.tsx`) now carries an inventory keyed
  to the scan date (`COOKIE_INVENTORY_REVIEWED`): the site sets no cookies of
  its own; local/session storage keys; Vercel Web Analytics (cookieless,
  24-hour hash); the Elfsight widget "when it loads"; Pexels' Cloudflare
  cookies `__cf_bm`/`_cfuvid` from the homepage video; Google Fonts. It says
  why there is no consent banner and how Do Not Track and Global Privacy
  Control are treated. Re-scan and update the tables whenever a script,
  embed, or media source changes.
- **Privacy Policy** adds the IP-country form gate and spam screening, the
  content providers the browser contacts, "does not sell sensitive personal
  data", a CAN-SPAM opt-out line, and a "Do Not Track and Global Privacy
  Control" section. Both policies are effective October 15, 2026; the Terms
  are unchanged.
- **Notice at collection**: `src/components/legal/FormPrivacyNotice.tsx`
  sits under the submit button of the contact, quote, support email, support
  chat, and portal sign-in forms (router links inside a router, anchors
  outside). `FormPrivacyNotice.test.tsx` checks each form carries it.
- **Elfsight chatbot removed** (same day, owner's decision): the script
  (`elfsightcdn.com`) had been refused by the CSP's `script-src`
  (`*.elfsight.com`), so the widget never ran in production.
  `ElfsightChatbot.tsx` and its test are deleted, `App.tsx` no longer mounts
  it, the CSP drops every Elfsight host and sets `frame-src 'none'` (the site
  embeds no iframes), `DivisionHeader` no longer looks for a chat launcher to
  make inert, and both policies say the site uses no chat widget
  (`LegalPages.test.tsx` forbids the name from reappearing). Never describe
  as active what the site does not load.

### Homepage testimonials removed until reviews can be linked (2026-10-15)

- The homepage "Customer Stories" band (`src/components/Testimonials.tsx`)
  showed three hard-coded five-star quotes attributed to named people and
  companies, with no link to a review source. The component is deleted and
  `HomePage` in `App.tsx` no longer renders it. Bring reviews back only when
  each one links to where it was posted (Google, Clutch, etc.).
- The admin sidebar's "Testimonials" entry still points at an unimplemented
  editor, as before; nothing on the live site reads it.

### Customers: Watchtower and an "Apps we've developed" section (2026-09-25)

- Watchtower (`watchtowerapp.app`, remote access software for MSP support
  teams) is the fifth customer on `/social-engineering/customers`, described
  from its own site. Its location, Boca Raton, FL, comes from the owner (the
  site names none).
- A new band below the list, "Apps we've developed" (`divisionApps`,
  `appsContent` in `content/customers.ts`), lists Watchtower with its
  platforms and link. Its JSON-LD is an `ItemList` of `SoftwareApplication`
  nodes authored by the division.

### Blog post heads from the server; no links to empty detail pages (2026-09-24)

- **Blog posts**: the raw HTML of every `/blog/:slug` declared the homepage
  canonical, title, and OG tags until JavaScript changed them, which Google
  advises against. `vercel.json` now rewrites `/blog/:slug` to
  `api/blog-page.ts`, which serves `dist/index.html` (shipped with
  `includeFiles`; Vercel compiles functions after `vite build`) with the
  post's head from `blogPostPageMeta` via `applyPageHead`, plus its JSON-LD in
  a `#page-jsonld` block (`PAGE_JSONLD_ELEMENT_ID`) that `usePageMeta`
  replaces rather than duplicates. A missing post is a real 404 with
  `noindex`; a database error is a 503 without `noindex`. It is a
  fixed-name function because the SPA catch-all shadows dynamic `[param]`
  routes.
- **ESM**: the `src/` modules it reaches (`blogSeo`, `pageMeta`,
  `structuredData`, `prerenderHead`, `cmsDetails`) use `.js` import
  specifiers. `blog-routes.test.ts` now follows imports from `api/` into
  `src/` and `types/`.
- **`/cybersecurity`**: its service and threat cards linked to 14
  `/service/*` and `/threat/*` pages, and production's CMS has no entries
  for any of them. The pages rendered "not found" while staying indexable,
  because an empty section looked like one still loading. Cards now link
  only to slugs the CMS lists (`useDetailSlugs`), and the detail pages go
  `noindex` once the section has been read (`useContentWithStatus`),
  including when it has no entries. `slugsFromContentList` moved to
  `src/lib/cmsDetails.ts`; `api/_lib/sitemap.ts` re-exports it.
- **Single-post API**: `api/blog/[id].ts` never ran in production for the
  same shadowing reason (GET returned the SPA shell, PUT/DELETE 405). It is
  now `api/blog/post.ts`, reached by a `/api/blog/:id` → `?id=:id` rewrite
  placed after `/api/(.*)`, so `list` and `generate-post` still resolve to
  their own files. A test forbids `[param]` files under `api/`. The admin
  blog screens never used this route: `BlogEditor` and `BlogPostManager`
  write through Supabase with the signed-in session (RLS allows
  `authenticated`).
- **Tests**: `src/test/api/blog-page.test.ts`,
  `src/components/cybersecurity/detailLinks.test.tsx`, plus additions to
  `usePageMeta.test.tsx`, `NotFoundPage.test.tsx`, and
  `division-integration.test.ts`.

### Blog posts held to an SEO and accuracy bar (2026-09-24)

The first automated post had three invented statistics (including a made-up
"Tech Research Group" study), 705 words, no internal links, and generic
"Introduction/Conclusion" headings.

- **Structured draft**: `api/blog/generate-post.ts` asks for JSON:
  keyword, title (45–60 characters), meta title (≤ 50), meta description
  (140–155), slug, intro, 5–6 sections of 220–300 words, 4 FAQs, and a
  conclusion. The prompt lists recent titles to avoid and forbids
  statistics, cited studies, and external links. There is now one call;
  the separate "trends" call is gone.
- **Quality gate** (`api/_lib/blogQuality.ts`): `reviewDraft` checks
  length (target 1,400–1,800 words, soft minimum 1,300, blocking under
  1,100), invented figures (`findStatistics`), keyword placement (title,
  first 100 words, a heading, meta description), meta lengths, generic
  headings, and the FAQ count. One repair call rewrites only the failing
  parts (`applyPatch`). A draft that is still blocked is not published
  (422).
- **Links**: `assembleContent` builds the Markdown (no H1: the page's H1
  is the title). It keeps only links to `LINKABLE_PAGES` and ends every
  post with links to the category's service page, its guide, and
  `/contact` (`CATEGORY_LINKS`). A test checks that each path is a real
  route.
- **Other**: `availableSlug` avoids slug collisions. `generate-post` has
  `maxDuration: 120` (`MAX_DURATION_SECONDS`, kept in step by a test).
  `BLOG_OPENAI_MODEL` overrides `gpt-4o-mini`. The post page adds
  `wordCount` and an `FAQPage` node (`faqsFromMarkdown` in
  `src/lib/blogSeo.ts`).

### Blog API routes fixed; weekly generation unblocked (2026-09-24)

- **Why nothing worked**: `api/blog/*` imported `src/lib/blog` without a
  `.js` extension (`ERR_MODULE_NOT_FOUND` under the repo's
  `"type": "module"`). Behind that was the browser Supabase client
  (`import.meta.env` is undefined in a function), and behind that anon-key
  writes that RLS rejects. The weekly cron had never reached the route:
  `pg_net` was not enabled, so every run failed with `schema "net" does not
  exist`, and it posted to the apex domain with an unset
  `app.admin_api_key`. The only post is the migration's sample.
- **Server code**: `api/_lib/blogStore.ts` (reads through the anon client in
  `api/_lib/supabasePublic.ts`, writes through the service role),
  `api/_lib/adminKey.ts`, and the typed `ApiRequest`/`ApiResponse` in
  `api/_lib/http.ts`. The pure helpers moved to `src/lib/blogUtils.ts`
  (`blog.ts` re-exports them). API code never imports `src/lib/blog`,
  `supabase`, `content`, or `blogGeneration`.
- **Admin auth** (`requireAdmin` in `api/_lib/adminKey.ts`, used by the blog
  writes, generate-post, and all three `api/seo/*` routes): either
  `x-admin-key` equal to `ADMIN_API_KEY` (the cron), or
  `Authorization: Bearer <Supabase access token>` of a signed-in user (the
  admin screens, via `adminAuthHeaders()` in `src/lib/adminAuth.ts`).
  Anything else is refused, and 503 when nothing is configured; these routes
  used to let everyone through when `ADMIN_API_KEY` was unset. PUT accepts
  only editable fields.
- **No secrets in the bundle**: the SEO screens used to send
  `VITE_ADMIN_API_KEY`, and the blog button called OpenAI from the browser
  with `VITE_OPENAI_API_KEY`/`VITE_PEXELS_API_KEY`. Vite inlines any
  `VITE_` value, so setting one published it. `src/lib/blogGeneration.ts`
  now calls the server route. `admin-auth.test.ts` allows only
  `VITE_SUPABASE_URL`, `VITE_SUPABASE_ANON_KEY`, and
  `VITE_SUPEROPS_PORTAL_URL` in `src/`.
- **`/sitemap-content.xml`** reads with the anon client too; it answered 503
  in production with the service-role client.
- **Cron**: migration `20260924120000` enables `pg_net` and posts to
  `https://www.newwaveitfl.com/api/blog/generate-post` with the key from
  Vault (`blog_admin_api_key`). Apply it by hand, as production's migration
  history shows the others were. Vercel needs `ADMIN_API_KEY`,
  `OPENAI_API_KEY`, and `SUPABASE_SERVICE_ROLE_KEY`. `generate-post` has
  `maxDuration: 60`.
- **Tests**: `src/test/api/blog-routes.test.ts` (it also requires a `.js`
  extension on every relative runtime import under `api/`),
  `src/test/api/admin-auth.test.ts`, and `src/lib/blogGeneration.test.ts`.

### SEO pass: indexing fixes, breadcrumbs, content sitemap (2026-09-24)

Covers New Wave IT and NW Social Engineering.

- **Blog posts rendered blank**: `BlogPostPage` called `usePageMeta` after
  its early returns, so every post crashed ("Rendered more hooks") once it
  loaded. Its meta now comes from `src/lib/blogSeo.ts` (`blogPostPageMeta`),
  with `BlogPosting` + `BreadcrumbList` JSON-LD. A missing slug is `noindex`;
  a network error is not, so a transient failure can't deindex a post.
- **Soft 404s**: a `path="*"` route renders `NotFoundPage` (`noindex`) for
  any unmatched URL, including unknown `/social-engineering/*` paths. The
  response is still HTTP 200 (the SPA catch-all). `/service/:slug` and
  `/threat/:slug` go `noindex` only once CMS content has loaded and the slug
  is absent. Unknown `/l/*` guides are `noindex`.
- **Content sitemap**: `/sitemap-content.xml` is rewritten to
  `api/sitemap-content.ts`, which lists blog posts (published ones only) and
  the CMS service/threat pages from Supabase (service role). It returns 5xx,
  never an empty sitemap, on failure. `robots.txt` lists both sitemaps;
  `public/sitemap.xml` still lists every static page.
- **Breadcrumbs**: each `IT_PAGE_META` entry has a `crumb` label, which
  becomes `breadcrumbs` (service categories and `/l/*` guides sit under
  Services). `renderRouteHtml` writes a `BreadcrumbList` block
  (`#page-breadcrumbs`) into the raw HTML, and `usePageMeta` takes it over at
  runtime and removes it on unmount. Pages that spread their registry entry
  get this automatically.
- **Shell graph**: `index.html` now declares the `#website` node that the
  division pages already referenced. `#business` links to `#organization`
  (`parentOrganization`). `HOME_PAGE_META` (`routeMeta.ts`) is the homepage
  head, and a test requires the shell's tags to equal it, so hydration no
  longer changes the homepage description or OG tags.
- **Titles/descriptions**: IT titles are at most 60 characters before the
  suffix, and descriptions at most 160 (tested). Guides drop their subtitle
  from the title. The four service categories that lacked `Service` JSON-LD
  now have it.
- **Bundle**: admin routes are `React.lazy` chunks (main chunk 994 → 868 kB,
  gzip 282 → 256 kB, with the Supabase env vars set as in production; a
  build without them drops supabase-js and reads ~125 kB smaller);
  `AdminLayout` suspends around its `<Outlet />`.
- **Tests**: `src/pages/BlogPostPage.test.tsx`, `src/pages/NotFoundPage.test.tsx`,
  `src/test/api/sitemap-content.test.ts`, `src/lib/usePageMeta.test.tsx`, plus
  breadcrumb, length, and homepage-parity checks in `it-prerender.test.ts`.

### Prerendered page heads for every static route (2026-09-22)

Every static New Wave IT page now serves raw HTML with its own `<title>`,
description, canonical, and Open Graph/Twitter tags. Before this change, each
of them declared the homepage canonical until JavaScript ran.

- **One source of truth**: `src/lib/routeMeta.ts` (`IT_PAGE_META`) holds the
  metadata for 23 static routes. The 6 `/l/*` guides come from
  `src/lib/serviceGuides.ts`. Pages call
  `usePageMeta(IT_PAGE_META['/path'])` or spread that entry and add `jsonLd`,
  which stays runtime-only. To change a page's title or description, edit the
  registry, not the page.
- **Shared resolver**: `src/lib/pageMeta.ts` provides `resolvePageMeta()` and
  `headEntries()`. `usePageMeta` and the prerender both use them, so the raw
  head and the hydrated head cannot drift.
- **Build**: `src/lib/prerenderHead.ts` (`applyPageHead`, `renderRouteHtml`),
  called from the `vite.config.ts` plugin, writes `dist/<route>/index.html`.
  `vercel.json` has one exact rewrite per route before the catch-all. The
  division prerender uses the same module.
- **Keywords**: every page writes `meta[name="keywords"]`; pages without their
  own get `DEFAULT_KEYWORDS` (the shell's value, pinned by a test).
- **Not prerendered**: `/` (the untouched shell) and the data-driven routes
  `/service/:slug`, `/threat/:slug`, and `/blog/:slug` (whose head
  `api/blog-page.ts` now writes at request time).
- **Adding a static page**: add it to `IT_PAGE_META` (with a `crumb`
  label), use it in the page, add a `vercel.json` rewrite and a sitemap
  `<url>`. The tests fail until all of them agree.
- **Tests**:
  - `src/test/seo/it-prerender.test.ts` checks the raw head of each route.
  - `src/test/seo/it-route-parity.test.tsx` renders each page at its real
    `App.tsx` route and compares its runtime meta with the prerender.
  - `src/lib/pageMeta.test.ts` covers the resolver.

### New Wave: Social Engineering division (2026-09-22)

A new division lives in the `/social-engineering` subfolder: New Wave IT's
social media, brand development, website design, marketing, integration, and
digital oversight division ("Growth decisions made on data, not guesswork.").
No New Wave IT URL, title, canonical, or structured data changed. Full notes:
`docs/social-engineering-division.md`.

- **Positioning**: the first launch (#73) described security testing
  (phishing, vishing, awareness training), which was wrong. #74 took it
  offline; the relaunch rebuilt the content around six services. "Social
  Engineering" is the brand name only: never describe the division as
  security testing (a test in `pages.test.tsx` guards this). The four retired
  service URLs 308 to the hub (`RETIRED_SERVICE_SLUGS`).
- **Publish switch**: `DIVISION_PUBLISHED` in `site.ts` gates the routes, the
  prerender, and the IT navbar/footer entries. Flip it together with
  `vercel.json` and the sitemap; `division-integration.test.ts` holds them in
  step.

- **Code**: `src/divisions/socialEngineering/`. `site.ts` holds paths and
  constants, `content/` holds the copy, `seo.ts` the per-page SEO and JSON-LD,
  `prerender.ts` the build-time head rewrite, `useDivisionMeta.ts` its runtime
  twin, and `routes.tsx` the lazy route components. It also holds the division
  components and pages, plus `division.css`, which adds only Lure Amber and
  Lure Amber Deep.
- **Prerender**: a `vite.config.ts` plugin writes
  `dist/social-engineering/**/index.html` with each page's own title,
  canonical, OG tags, favicon, and JSON-LD. `vercel.json` rewrites each
  division URL to its file before the SPA catch-all. The build throws if
  `index.html` changes shape.
- **Brand assets**: `public/brand/social-engineering/` holds the kit's
  outlined SVG logos, icons, OG image, and manifest. Naming is "New Wave: Social
  Engineering" on first reference, then "NW Social Engineering", and never
  "NWSE".
- **Type (division only)**: `type.css` self-hosts Plus Jakarta Sans, Inter, and
  IBM Plex Mono (OFL, `public/brand/social-engineering/fonts/`) as
  `'NWSE Display/Text/Mono'`, scoped to `.nwse-root`. Headings, body, labels,
  and kickers use its `nwse-type-*` scale, not Tailwind font utilities.
  `.nwse-kicker` and `.nwse-label` set colour only.
- **Icons (division only)**: `icons/iconData.ts` (pure data, 35 icons) and
  `<NwseIcon name size title? accentColor? />`. The single amber accent wave
  follows `--nwse-icon-accent`. There is no `lucide-react` under
  `src/divisions`, and a test enforces it. The shared `Contact` takes an
  optional `icons` prop that defaults to Lucide. See the "Icons" section of
  the division doc.
- **Motion (division only)**: `motion/` holds the line-art scenes (SVG +
  framer-motion; the contract is `motion/SceneFrame.tsx`'s header comment).
  `motion/scenes/index.ts` (`PAGE_SCENES`) lazy-loads one scene per page;
  `SceneSlot` reserves the 3:2 box and loads a scene only near the viewport.
  Placed by `DivisionHero` (`scene`, `sceneOnPhones`, `sceneSize`) on the hub,
  the six service pages, `/contact`, and Contact us, and by `PointGrid` in the
  hub's "What we gather" band. Croissance and Customers reuse registered
  scenes in their heroes (`hub`; `hubSection`, beside the text only). Scenes play once, hold the final frame, and
  render it statically under reduced motion (read live); they are
  `aria-hidden`, and left out in forced colours and print. A scene that fails
  to load leaves its empty box (`SceneSlot`'s own error boundary, fresh for
  every page) and never triggers main.tsx's stale-chunk reload: the registry
  loads scenes through `loadDecorativeChunk` (`src/lib/chunkReload.ts`). The
  hero's scene layout switches at em widths (48/64/80em), like the header, so
  enlarged text keeps the text column. No IT module reaches `motion/`, even
  through division modules; the registry and `SceneSlot` reach no other
  `motion/` module statically; and Tailwind skips the folder
  (`scenes.test.tsx`). See the "Motion" section of the division doc.
- **Section grounds (division only)**: every light `Band` and the shared
  contact section carry the division's currents faintly, as a background
  image (`components/bandCurrents.svg`, painted by `.nwse-band::before` in
  `division.css`). The cap on their strength is text contrast (4.5:1 wherever
  a current passes behind text), which `grounds.test.tsx` computes. The step
  timeline's band stays plain on phones, where its labels sit on the ground.
  Dark sections use the hero's currents (`DarkCurrents`).
- **IT touch points**: a Navbar Services-menu entry and mobile link, a Footer
  link ("Growth Marketing & Advertising" since 2026-10-21), and sitemap
  entries. `App.tsx` hides the IT `WaveBackground` and `FloatingNav` on
  division paths.
- **Leads**: `Contact` accepts optional `inquiry`, `intro`, `icons`, and
  `details` props. The API allow-lists `inquiry: 'social-engineering'` and
  prefixes the notification subject.
- **Customers and Contact us** (`/social-engineering/customers`,
  `/social-engineering/contact-us`): linked from the header, phone sheet, and
  footer next to the amber "Book a discovery call" (`/contact`, which is
  unchanged apart from those links). Customers says what
  each business is, never what was done for it: no services, results,
  ratings, quotes, logos, or screenshots (`customers.test.ts`). The one
  exception, at the owner's request, is its "Apps we've developed" band
  (`divisionApps`), which says the division developed each app and still
  claims no results or ratings. Contact us
  takes phone, email, and address from the footer's CMS values and leaves out
  the Call row rather than show the placeholder `(954) 555-0100`
  (`contactDetails.ts`). See "Customers and Contact us" in the division doc.
- **Adding a service**: update the content file, `divisionServices`,
  `DIVISION_SERVICE_SLUGS`, the `vercel.json` rewrite, the sitemap, and a
  hero scene registered in `PAGE_SCENES` (`motion/scenes/index.ts`). The
  tests fail until all of them agree.
- **Adding a page**: a path in `site.ts`, content in `content/`, a
  `…PageSeo()` in `allDivisionPages()` (`seo.ts`), the page in `pages/`, its
  module in `divisionPageModule()` (`preload.ts`), a lazy route in
  `routes.tsx` and a `<Route>` in `App.tsx`'s `DIVISION_PUBLISHED` block, a
  `vercel.json` rewrite, a sitemap `<url>`, and header/footer links if needed.
  Follow Customers or Contact us; the tests fail until they agree.
- **Tests**: `src/divisions/socialEngineering/*.test.ts(x)` and
  `src/test/seo/division-integration.test.ts`, which pins every pre-existing
  sitemap URL and the IT homepage head.

### Rotating Hero Video (2026-09-09)

Superseded on 2026-12-23 by the interactive hero picture (above): the video,
its clips and its component are gone.

The home hero's animated WebGL wave (`HeroRibbonField` / `ribbonScene`) was
replaced with a full-bleed background video that rotates through muted
Pexels clips:

- **Clips** (`src/components/hero/heroVideoClips.ts`): seven curated
  Pexels videos covering IT services, managed services, and help desk,
  hotlinked from `videos.pexels.com` (720p/1080p, 960px under 640px) with
  Pexels poster frames; `CLIP_PLAY_SECONDS` and `CROSSFADE_MS` tune the
  rotation
- **Component** (`src/components/hero/HeroVideoRotator.tsx`): plays one
  clip at a time with the next clip preloading underneath, crossfades
  after `CLIP_PLAY_SECONDS` or when a clip ends, skips clips that error,
  pauses when off-screen or the tab is hidden, and applies a brand tint;
  reports `onReady` on the first playing clip and `onFailure` if every
  clip errors or Data Saver is on, so `Hero.tsx` keeps its static
  `CurrentField` fallback logic unchanged
- **CSP**: `vercel.json` `media-src` allows `https://videos.pexels.com`
- **Tests**: `src/components/hero/HeroVideoRotator.test.tsx`

### Contact Form Spam Prevention (2026-08-25)

Layered, server-enforced screening on `/api/send-contact-email`:

- **Shared checks** (`api/_lib/spam.ts`): stateless HMAC timing token
  (GET issues it, POST must return it aged 3s–6h; secret is
  `CONTACT_FORM_TOKEN_SECRET`, falling back to `RESEND_API_KEY`),
  honeypot field, gibberish-name and message-content heuristics,
  gmail-alias-collapsing email normalization
- **Route**: in-memory rate limits (5/10min per IP, 3/hour per mailbox),
  detected spam gets a fake success response and no email; the
  `contact_submissions` insert moved server-side (service role)
- **Contact.tsx**: fetches the token on mount, renders the hidden
  `company_website` honeypot, no longer inserts into Supabase directly
- **Migration** `20260825120000` drops the public INSERT policy on
  `contact_submissions` (apply after deploying the frontend)
- **Geo gate** (`api/_lib/geo.ts`): non-US traffic (per Vercel's
  `x-vercel-ip-country` header) is silently dropped on the contact, quote,
  and support-ticket endpoints; override with `GEO_ALLOWED_COUNTRIES`
  (comma-separated, `*` disables); fails open off-Vercel
- **Quote + support-ticket endpoints** also got the IP/mailbox rate limits
  (no honeypot/token yet — their forms are untouched)
- **Tests**: `src/test/api/` covers the token, heuristics, geo gate, and
  all three routes

### Unified Admin Dashboard (2026-08-16)

Implemented a unified admin dashboard with centralized content management:

- **Centralized ContentManager** (`src/admin/ContentManager.ts`)
  - Optimistic updates for instant UI feedback
  - Batch publish to Supabase
  - State subscription system for React components
  - Singleton pattern for app-wide state

- **BroadcastChannel Sync** (`src/lib/content.ts`)
  - Real-time cache updates across browser tabs
  - Polling fallback (30s) for production environments
  - Integrated into useContent hook for automatic sync

- **Unified Dashboard** (`/admin/unified`; removed 2026-10-21, see the admin
  panel rework entry above)
  - Hero and Services editors migrated

## Content Structure

Content is stored in Supabase `site_content` table:
- `section`: Content area (hero, services, etc.)
- `key`: Field name within section
- `value`: Text or JSON string

## Admin Editors

### Section editors (one component)
Every `site_content` section is edited by `src/admin/SectionPage.tsx`, drawn
from its descriptor in `src/admin/sections/descriptors.ts` (see "Admin panel
rework, phase 2" above). Pieces: `components/BlockCard.tsx`,
`components/FieldInput.tsx`, `components/ListRows.tsx`.

### Other editors
- PricingUnitsEditor - `/src/admin/editors/PricingUnitsEditor.tsx` (the
  `pricing_units` table)
- Blog - `src/admin/blog/`

### SEO Editors
- SeoPortal - `/src/admin/seo/SeoPortal.tsx`
- SeoPageEditor - `/src/admin/seo/SeoPageEditor.tsx`

## Key Components

### ContentManager
- **Location**: `src/admin/ContentManager.ts`
- **Pattern**: Singleton with subscription-based state management
- **Methods**:
  - `loadSection(section)` - Load content from Supabase
  - `updateField(section, key, value)` - Optimistic field update
  - `publishChanges()` - Batch publish pending changes
  - `discardChanges()` - Revert unsaved changes
  - `subscribe(listener)` - Subscribe to state updates

### useContent Hook
- **Location**: `src/lib/useContent.ts`
- **Features**:
  - Automatically loads section content
  - BroadcastChannel listener for real-time updates
  - Polling fallback for production environments
  - localStorage caching

## Testing

### Integration Tests
- **Location**: `src/test/integration/content-sync.test.ts`
- **Coverage**: ContentManager load, update, publish, discard, subscriptions
- **Run**: `npm test -- src/test/integration/content-sync.test.ts`

### All Tests
- **Run**: `npm test`
- **Framework**: Vitest
- **On GitHub**: `.github/workflows/test.yml` runs the typecheck and every test
  (in two halves) on each pull request and each push to `main`, with no
  secrets. Lint is not part of it.
- **Dates**: a test that pins a date and calls a route pins the clock too
  (`vi.useFakeTimers({ toFake: ['Date'] })`, `vi.setSystemTime(NOW)`, and
  `vi.useRealTimers()` after): the routes read the real one, so a date passed
  to one half of a test alone goes stale. `faketime -f '+1y' npx vitest run
  <file>` shows whether a file depends on today.

## Documentation

- **User Guide**: `docs/admin-guide.md` - How to use the unified admin dashboard
- **Migration Guide**: `docs/editor-migration-guide.md` - How to migrate remaining editors
- **Implementation Plan**: `docs/superpowers/plans/2026-08-16-unified-admin-dashboard.md`

## Development Workflow

### Adding New Section Editors

1. Add the section's descriptor to `src/admin/sections/descriptors.ts`
   (its blocks and fields; the stored shape must match what the public
   component reads)
2. Add `<Route path="…" element={<SectionPage section="…" />} />` under
   `/admin` in `src/App.tsx`
3. Add the entry to `src/admin/adminNav.ts` under its site page
4. `adminNav.test.ts` and `sections/sections.test.ts` check the rest; see
   "Adding an editor" in `docs/admin-guide.md`

### Running the Project

```bash
# Install dependencies
npm install

# Development server
npm run dev

# Type checking
npm run typecheck

# Run tests
npm test

# Production build
npm run build
```

## Next Steps

1. Implement live preview pane (iframe-based): phase 3 of the admin rework
2. Add version history support
3. Add keyboard shortcuts for common actions

## Architecture Notes

### State Management Flow
```
User Input → Editor Component → ContentManager.updateField()
                                                    ↓
                                            Optimistic UI Update
                                                    ↓
                                    User clicks "Publish Changes"
                                                    ↓
                                      ContentManager.publishChanges()
                                                    ↓
                                          Batch Supabase Upsert
                                                    ↓
                                    BroadcastChannel Update → Other Tabs
                                                    ↓
                                    Polling Fallback (30s) → Live Site
```

### Real-time Sync Mechanism
1. Admin publishes changes via ContentManager
2. Changes written to Supabase and localStorage
3. BroadcastChannel posts message to other tabs
4. useContent hook receives update
5. Component re-renders with new content
6. Polling fallback catches missed updates (production)

## Blog System (2026-08-16)

### Database
- `blog_posts` table with SEO-optimized fields
- Row Level Security: public read, authenticated write
- Indexes on published_at, category, slug

### API Endpoints
Admin auth is `x-admin-key` matching `ADMIN_API_KEY` or a signed-in
admin's Supabase session (`Authorization: Bearer`); see `requireAdmin`.
- `POST /api/blog/generate-post` - AI generation (admin auth; the weekly cron)
- `GET /api/blog/list` - List posts (`page`, `limit` ≤ 50, `category`, `search`)
- `GET /api/blog/:id` - Fetch single post
- `PUT /api/blog/:id` - Update post's editable fields (admin auth)
- `DELETE /api/blog/:id` - Delete post (admin auth)

### Admin Components
- `src/admin/blog/BlogPostManager.tsx` - List view with actions
- `src/admin/blog/BlogEditor.tsx` - Edit/create with Markdown preview
- `src/admin/blog/BlogSettings.tsx` - AI parameters and schedule

### Frontend Pages
- `/blog` - Dynamic blog listing from database
- `/blog/:slug` - Individual post with SEO metadata

### AI Generation
- GPT-4o-mini (override with `BLOG_OPENAI_MODEL`); drafts pass `reviewDraft`
  (`api/_lib/blogQuality.ts`) before anything is published
- Pexels API for featured images
- Weekly automation via Supabase pg_cron

### Utilities
- `src/lib/blog.ts` - Database operations and helpers
- `types/blog.ts` - TypeScript interfaces

## Git History

Recent commits for unified admin dashboard:
- `23f898b` docs: add admin dashboard guides
- `2ef8cb4` test: add integration tests for content sync
- `8fe6bfa` feat: add real-time cache sync to useContent hook
- `e02f314` feat: add link to unified dashboard from admin home
- `168a8e3` feat: add route for unified admin dashboard
- `751670c` feat: create UnifiedAdminDashboard component
- `6ce0f7a` refactor: ServicesEditor to use ContentManager
- `dc7756e` refactor: HeroEditor to use ContentManager
- `e5e94e9` feat: add SidebarNavigation component
- `fd68bd0` feat: add PublishBar component
- `859cdca` feat: create ContentManager for centralized state
- `79a68c4` fix: reuse BroadcastChannel instance to prevent resource leak
- `10d3c11` feat: add BroadcastChannel support for real-time content sync

Recent commits for blog system:
- `de177ca` feat: add weekly blog generation scheduling
- `8800d29` feat: integrate blog into unified admin dashboard
- `50fc049` feat: add blog settings component
- `57f8a0d` feat: add blog editor component
- `2b7ff27` feat: add blog post manager component
- `fd6b8a9` feat: add dynamic blog pages and individual post page
- `637ca63` feat: add AI blog post generation endpoint
- `4cf4600` feat: add blog CRUD API endpoint
- `90f7100` feat: add blog list API endpoint
- `b3f2ac9` feat: add blog utility functions
- `70eca85` feat: create blog_posts table with RLS policies
