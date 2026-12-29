-- Exact restore for migration 20261229120000 (never applied on its own):
-- puts "Fort Lauderdale team" back under the homepage's "Local" stat, but
-- only while the row still holds what that migration wrote.

update public.site_content
set value = $t$[{"value":"24/7","label":"Service and monitoring"},{"value":"Local","label":"Fort Lauderdale team"},{"value":"Flat-rate","label":"Per-device pricing"}]$t$, updated_at = now()
where section = 'hero' and key = 'stats'
  and md5(value) = 'f08493e7534071c06f65da017c2fbf04';
