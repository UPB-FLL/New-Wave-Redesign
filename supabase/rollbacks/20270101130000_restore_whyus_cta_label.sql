-- Exact restore for migration 20270101130000 (never applied on its own):
-- puts "Schedule a Free Assessment" back on the Why Us button, but only while
-- the row still holds what that migration wrote.

update public.site_content
set value = $t$Schedule a Free Assessment$t$, updated_at = now()
where section = 'whyus' and key = 'cta_label'
  and md5(value) = '597e3e7649aadc79ba9ced4143b2bd83';
