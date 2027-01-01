-- Restores the three rows migration 20261231130000 rewrote, each only while it
-- still holds the migration's value (md5 guard). Never applied by Supabase.

update public.site_content
set value = E'Fort Lauderdale\'s trusted IT partner', updated_at = now()
where section = 'about' and key = 'headline'
  and md5(value) = 'df420618a4c8be1ef8f1534fc3bb8ff5';

update public.site_content
set value = E'IT for Fort Lauderdale\nand South Florida', updated_at = now()
where section = 'about' and key = 'years_label'
  and md5(value) = '10267fae7d3555068e1d40d60949bd18';

update public.site_content
set value = E'Fort Lauderdale\'s trusted IT services partner. Protecting and powering South Florida businesses.', updated_at = now()
where section = 'footer' and key = 'tagline'
  and md5(value) = '215f679b96450a8ff5d9f62f3510bfa2';
