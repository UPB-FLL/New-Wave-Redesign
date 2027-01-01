-- Owner, 2026-12-31: "Enforce that site wide": the site describes New Wave IT
-- as South Florida's, not Fort Lauderdale's. These three CMS rows are what
-- /about's heading and badge label and every page's footer tagline show.
-- Each update runs only while the row still holds the value snapshotted in
-- docs/geo/evidence/2026-12-31/site_content-south-florida-site-wide.snapshot.json
-- (md5 guard), so it is idempotent and leaves an edited row alone.
-- Restore: supabase/rollbacks/20261231130000_restore_south_florida_rows.sql.

update public.site_content
set value = E'South Florida\'s trusted IT partner', updated_at = now()
where section = 'about' and key = 'headline'
  and md5(value) = '5c9fa60f84a207eea5b6203147c0fe20';

update public.site_content
set value = E'IT for businesses across\nSouth Florida', updated_at = now()
where section = 'about' and key = 'years_label'
  and md5(value) = '50f1d0b7198b49be2d682a6422bd9245';

update public.site_content
set value = E'South Florida\'s trusted IT services partner. Protecting and powering businesses across the region.', updated_at = now()
where section = 'footer' and key = 'tagline'
  and md5(value) = '632b0f7819003ffba7c56c9dedaac69b';
