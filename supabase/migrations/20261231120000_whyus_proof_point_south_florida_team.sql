-- Owner, 2026-12-31: the Why Us checklist's "Local Fort Lauderdale team"
-- says South Florida too (after migration 20261229120000 changed the hero's
-- "Local" stat to "South Florida team"). whyus.proof_points is that checklist,
-- shown on the homepage and on /why-us; only that item changes, to
-- "Local South Florida team". The other four items stay as they are.
--
-- A whole-field rewrite guarded on the md5 of the row as snapshotted
-- (docs/geo/evidence/2026-12-31/site_content-whyus-proof-points.snapshot.json):
-- a row edited since is left alone. Idempotent; never raises. Exact restore:
-- supabase/rollbacks/20261231120000_restore_whyus_proof_point.sql.

update public.site_content
set value = $t$["No long-term contracts required","Flat-rate transparent pricing","Local South Florida team","Dedicated account manager for every client","Proactive — we fix issues before you notice them"]$t$, updated_at = now()
where section = 'whyus' and key = 'proof_points'
  and md5(value) = '99f53450b1427dde59aa940471736795';
