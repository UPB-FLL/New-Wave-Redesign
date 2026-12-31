-- Exact restore for migration 20261231120000 (never applied on its own):
-- puts "Local Fort Lauderdale team" back in the Why Us checklist, but only
-- while the row still holds what that migration wrote.

update public.site_content
set value = $t$["No long-term contracts required","Flat-rate transparent pricing","Local Fort Lauderdale team","Dedicated account manager for every client","Proactive — we fix issues before you notice them"]$t$, updated_at = now()
where section = 'whyus' and key = 'proof_points'
  and md5(value) = '4350b994a4c1225d9c88062eaed6039b';
