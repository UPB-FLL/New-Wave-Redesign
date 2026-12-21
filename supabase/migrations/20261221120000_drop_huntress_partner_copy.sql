-- Owner, 2026-12-21: "remove the huntress partner from the page, they dont
-- need to know whats in our stack". The /why-us card "Partner-Backed
-- Engineers" names Microsoft and Cisco only; the code fallbacks (WhyUs.tsx,
-- About.tsx) and every page's partner and tool lists change in the same PR.
--
-- A whole-field rewrite guarded on the md5 of the row as snapshotted
-- (docs/geo/evidence/2026-12-21/site_content-whyus-feature-cards.snapshot.json):
-- a row edited since is left alone. Idempotent; never raises. Exact restore:
-- supabase/rollbacks/20261221120000_restore_huntress_partner_copy.sql.
-- trustbar.items still names Huntress but nothing reads it since the homepage
-- carousel was removed (2026-12-21); it is left as it is.

update public.site_content
set value = $t$[{"title":"24/7 Service & Monitoring","desc":"Round-the-clock monitoring and support so issues are caught and resolved before they impact your business."},{"title":"Partner-Backed Engineers","desc":"New Wave IT is a Microsoft and Cisco partner."},{"title":"Dedicated Project Managers","desc":"Every engagement comes with a dedicated project manager keeping timelines and deliverables on track."},{"title":"Strategic Technology Advisors","desc":"We align your technology investments with your business goals for long-term success."}]$t$, updated_at = now()
where section = 'whyus' and key = 'feature_cards'
  and md5(value) = 'ecf4488bd2e3577331403eace6ad707a';
