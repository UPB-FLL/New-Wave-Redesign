-- Exact restore for migration 20261221120000 (never applied on its own):
-- puts back the /why-us card text as it was before, but only while the row
-- still holds what that migration wrote.

update public.site_content
set value = $t$[{"title":"24/7 Service & Monitoring","desc":"Round-the-clock monitoring and support so issues are caught and resolved before they impact your business."},{"title":"Partner-Backed Engineers","desc":"New Wave IT is a Microsoft, Cisco, and Huntress partner."},{"title":"Dedicated Project Managers","desc":"Every engagement comes with a dedicated project manager keeping timelines and deliverables on track."},{"title":"Strategic Technology Advisors","desc":"We align your technology investments with your business goals for long-term success."}]$t$, updated_at = now()
where section = 'whyus' and key = 'feature_cards'
  and md5(value) = '05633978e887dc3e91f4dae7e2e5968a';
