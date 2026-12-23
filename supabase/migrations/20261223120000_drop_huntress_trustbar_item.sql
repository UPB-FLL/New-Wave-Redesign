-- Owner, 2026-12-23: "remove the trustbar Huntress row from the CMS too".
-- trustbar.items listed "Huntress Partner" first; nothing has read it since
-- the homepage carousel was removed (2026-12-21), but the row should not name
-- the stack either (migration 20261221120000 left it as it was). The other
-- four items (Microsoft, Cisco, flat-rate pricing, the local team) stay.
--
-- A whole-field rewrite guarded on the md5 of the row as snapshotted
-- (docs/geo/evidence/2026-12-23/site_content-trustbar-items.snapshot.json):
-- a row edited since is left alone. Idempotent; never raises. Exact restore:
-- supabase/rollbacks/20261223120000_restore_huntress_trustbar_item.sql.

update public.site_content
set value = $t$[{"icon":"Award","label":"Microsoft Partner","sub":"Microsoft 365 and Azure"},{"icon":"Users","label":"Cisco Partner","sub":"Network solutions"},{"icon":"Star","label":"Flat-Rate Pricing","sub":"Published per-device rates"},{"icon":"Briefcase","label":"Local Team","sub":"Fort Lauderdale based"}]$t$, updated_at = now()
where section = 'trustbar' and key = 'items'
  and md5(value) = '26cff3076939c113f3fdf384aa59140b';
