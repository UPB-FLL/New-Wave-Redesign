-- Owner, 2026-12-29: "change the Local stat to South Florida team".
-- hero.stats is the three figures under the homepage headline; its second
-- reads "Local" over "Fort Lauderdale team". Only that label changes, to
-- "South Florida team"; "24/7" and "Flat-rate" stay as they are.
--
-- A whole-field rewrite guarded on the md5 of the row as snapshotted
-- (docs/geo/evidence/2026-12-29/site_content-hero-stats.snapshot.json):
-- a row edited since is left alone. Idempotent; never raises. Exact restore:
-- supabase/rollbacks/20261229120000_restore_hero_stats_label.sql.

update public.site_content
set value = $t$[{"value":"24/7","label":"Service and monitoring"},{"value":"Local","label":"South Florida team"},{"value":"Flat-rate","label":"Per-device pricing"}]$t$, updated_at = now()
where section = 'hero' and key = 'stats'
  and md5(value) = '6375d4a94d7db2c97ed4139083836cf7';
