-- Exact restore for migration 20261223120000 (never applied on its own):
-- puts the "Huntress Partner" item back at the head of trustbar.items, but
-- only while the row still holds what that migration wrote.

update public.site_content
set value = $t$[{"icon":"Shield","label":"Huntress Partner","sub":"Managed threat detection"},{"icon":"Award","label":"Microsoft Partner","sub":"Microsoft 365 and Azure"},{"icon":"Users","label":"Cisco Partner","sub":"Network solutions"},{"icon":"Star","label":"Flat-Rate Pricing","sub":"Published per-device rates"},{"icon":"Briefcase","label":"Local Team","sub":"Fort Lauderdale based"}]$t$, updated_at = now()
where section = 'trustbar' and key = 'items'
  and md5(value) = 'f324b5c5e8ac6a7551a44f8bbee2f463';
