-- Rewrites production's migration history to the repo's migration files
-- (2026-12-23; owner: "fix the Supabase migration version mismatch").
--
-- Never applied by Supabase itself: this folder is not supabase/migrations.
-- Run once with execute_sql (never apply_migration, which would record a row
-- of its own). It changes only supabase_migrations.schema_migrations: no
-- schema, no data. Every file below was checked to be in effect in
-- production first (docs/supabase-migration-history.md). The rows it
-- replaces are kept in supabase_migrations.schema_migrations_backup_20261223;
-- restore: supabase/rollbacks/20261223_restore_migration_history.sql.

begin;

delete from supabase_migrations.schema_migrations
where version not in (
  '20260409144331',
  '20260409152113',
  '20260416120000',
  '20260503000000',
  '20260809120000',
  '20260816160000',
  '20260816170000',
  '20260825120000',
  '20260924120000',
  '20261020120000',
  '20261021120000',
  '20261021140000',
  '20261022120000',
  '20261023120000',
  '20261024120000',
  '20261024130000',
  '20261025120000',
  '20261026120000',
  '20261027120000',
  '20261028120000',
  '20261029120000',
  '20261030120000',
  '20261031120000',
  '20261101120000',
  '20261102120000',
  '20261103120000',
  '20261104120000',
  '20261105120000',
  '20261106120000',
  '20261107120000',
  '20261221120000',
  '20261223120000'
);

insert into supabase_migrations.schema_migrations (version, name) values
  ('20260409144331', 'create_contact_submissions'),
  ('20260409152113', 'create_site_content_and_admin'),
  ('20260416120000', 'create_seo_pages'),
  ('20260503000000', 'create_pricing_units'),
  ('20260809120000', 'create_support_portal_and_chat'),
  ('20260816160000', 'create_blog_posts_table'),
  ('20260816170000', 'schedule_blog_generation'),
  ('20260825120000', 'restrict_contact_submissions_insert'),
  ('20260924120000', 'fix_blog_generation_cron'),
  ('20261020120000', 'create_marketing_audits'),
  ('20261021120000', 'groundswell_engine'),
  ('20261021140000', 'groundswell_partners'),
  ('20261022120000', 'groundswell_benchmark'),
  ('20261023120000', 'groundswell_white_label'),
  ('20261024120000', 'groundswell_review_status'),
  ('20261024130000', 'groundswell_customers'),
  ('20261025120000', 'groundswell_auto_competitors'),
  ('20261026120000', 'groundswell_reports'),
  ('20261027120000', 'groundswell_stages'),
  ('20261028120000', 'groundswell_client_accounts'),
  ('20261029120000', 'groundswell_phases'),
  ('20261030120000', 'groundswell_discovery_inputs'),
  ('20261031120000', 'support_ticket_alerts'),
  ('20261101120000', 'groundswell_headway'),
  ('20261102120000', 'contact_copy_without_response_times'),
  ('20261103120000', 'drop_pricing_tiers_row'),
  ('20261104120000', 'groundswell_agent'),
  ('20261105120000', 'groundswell_agent_learnings'),
  ('20261106120000', 'groundswell_agent_training'),
  ('20261107120000', 'groundswell_internal_report_kind'),
  ('20261221120000', 'drop_huntress_partner_copy'),
  ('20261223120000', 'drop_huntress_trustbar_item')
on conflict (version) do update set name = excluded.name;

commit;
