-- Owner, 2027-01-01: "Align homepage buttons". The homepage's two buttons to
-- the contact page said different things: the hero's (hero.cta_primary) "Get a
-- Free Assessment" and Why Us's (whyus.cta_label) "Schedule a Free Assessment".
-- whyus.cta_label takes the hero's words. It is the button under the Why Us
-- checklist on the homepage and the header button of /why-us.
--
-- Guarded on the md5 of the row as snapshotted
-- (docs/geo/evidence/2027-01-01/site_content-whyus-cta-label.snapshot.json):
-- a row edited since is left alone. Idempotent; never raises. Exact restore:
-- supabase/rollbacks/20270101120000_restore_whyus_cta_label.sql.

update public.site_content
set value = $t$Get a Free Assessment$t$, updated_at = now()
where section = 'whyus' and key = 'cta_label'
  and md5(value) = '189a5d14bd176128e474e8da6260a485';
