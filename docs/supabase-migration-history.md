# Supabase migration history (2026-12-23)

Owner's ask: "fix the Supabase migration version mismatch".

## The problem

Supabase's GitHub integration checks production on every push to `main`. It
compares the versions production has recorded
(`supabase_migrations.schema_migrations`) with the files in
`supabase/migrations/`, then runs any file production has not recorded. The
check failed on every run with "Remote migration versions not found in local
migrations directory" (seen on the merges of #202, #205 and #206). While it
fails it applies nothing.

Most migrations had been applied to production by hand, through the Supabase
MCP's `apply_migration`, which records the time of applying as the version
and not the file's name. Some were applied in parts, and six were applied
without any record. Before the repair, production held 33 rows: 3 matched a
file; 30 did not; 6 files had no row.

## What was checked first

Marking a file as applied is only safe when its effects are already in
production; a file left unrecorded would be run on the next merge (six of
them would have failed on `CREATE POLICY`, re-inserted seed rows, or pointed
the weekly blog job back at its broken August settings).

- **Objects** (a script read every `CREATE TABLE`, `CREATE INDEX`,
  `CREATE POLICY`, `CREATE FUNCTION`, `cron.schedule`, `ADD COLUMN` and
  `DROP POLICY IF EXISTS` from the 32 files and looked each up in
  production): 130 of 133 present. Two of the three are expected (the
  contact-form insert policy of `20260409144331`, dropped later by
  `20260825120000`; the queue policy `20261022120000` drops and re-creates,
  which is present). The third is a real gap: the `groundswell-partner-cleanup`
  job of `20261021140000` (a daily delete of expired partner sessions and
  links) was never created. Owner, 2026-12-23: leave it out; it can be added
  as its own change.
- **Constraints and data**: the status check has `review`, the benchmark
  competitors check is gone, the report-kind check has `internal`, none of
  the contact and pricing copy is still at the old md5s, `pricing.tiers` is
  gone, `whyus.feature_cards` and `trustbar.items` are at their new md5s,
  and both storage buckets exist.

## What was run

1. A copy of the history: `supabase_migrations.schema_migrations_backup_20261223`
   (33 rows; not in a schema the site's API exposes; no access for `anon` or
   `authenticated`).
2. `supabase/repairs/20261223_migration_history_to_repo_versions.sql`, with
   `execute_sql` (not `apply_migration`, which would have added a row of its
   own): the history now holds exactly the 32 files' versions and names. No
   schema or data changed.

Restore: `supabase/rollbacks/20261223_restore_migration_history.sql` puts
the 33 rows back from the copy.

## Old versions and the files they stand for

| Recorded before | Name recorded | File |
| --- | --- | --- |
| 20260409144331 | create_contact_submissions | same |
| 20260409152113 | create_site_content_and_admin | same |
| (none) | | 20260416120000_create_seo_pages |
| (none) | | 20260503000000_create_pricing_units |
| 20261023202203, 20261023202211, 20261023202328 | support_portal_login_tables, support_chat_tables, support_chat_increment_fn | 20260809120000_create_support_portal_and_chat |
| (none) | | 20260816160000_create_blog_posts_table |
| (none) | | 20260816170000_schedule_blog_generation |
| (none) | | 20260825120000_restrict_contact_submissions_insert |
| 20260924211941 | fix_blog_generation_cron | 20260924120000 |
| 20261020165444 | create_marketing_audits | 20261020120000 |
| 20261021023209 | groundswell_engine | 20261021120000 |
| 20261021032732, 20261021032744, 20261021032755 | groundswell_partners_tables, _audit_link, _updated_at | 20261021140000_groundswell_partners (its cleanup job was not applied) |
| 20261022120000 | groundswell_benchmark | same |
| 20261021200222 | groundswell_white_label | 20261023120000 |
| 20261021235846 | groundswell_review_status | 20261024120000 |
| 20261022155400 | groundswell_customers | 20261024130000 |
| 20261022031133 | groundswell_auto_competitors | 20261025120000 |
| 20261022031140 | groundswell_reports | 20261026120000 |
| 20261022155401, 20261022161554 | groundswell_stages (twice) | 20261027120000 |
| 20261022161500 | groundswell_client_accounts | 20261028120000 |
| 20261022201540, 20261022201548, 20261022202913 | groundswell_phases_columns_assets, _report_kinds, _worker_cron | 20261029120000_groundswell_phases |
| 20261023174915 | groundswell_discovery_inputs | 20261030120000 |
| 20261023202150 | support_ticket_alerts | 20261031120000 |
| 20261027000245 | groundswell_headway | 20261101120000 |
| 20261027190727 | contact_copy_without_response_times | 20261102120000 |
| (none) | | 20261103120000_drop_pricing_tiers_row |
| 20261027190804 | groundswell_agent | 20261104120000 |
| 20261027190819 | groundswell_agent_learnings | 20261105120000 |
| 20261027225219 | groundswell_agent_training | 20261106120000 |
| 20261117163913 | groundswell_internal_report_kind | 20261107120000 |
| 20261221235739 | drop_huntress_partner_copy | 20261221120000 |
| 20261223194743 | drop_huntress_trustbar_item | 20261223120000 |

## Applying a migration from now on

Production's history must hold each file's own version, or the next merge
fails the check again (or runs the file a second time).

- **On merge** (the default): the integration runs every file in
  `supabase/migrations/` that production has not recorded, when its PR
  merges to `main`, and records it under the file's version.
- **By hand before the merge** (when the build must read a new CMS value at
  the deploy): run the file's SQL with `execute_sql`, then record it under
  the file's own version in the same call:
  `insert into supabase_migrations.schema_migrations (version, name) values ('<version>', '<name>');`
  Never `apply_migration`: it records the time of applying instead. If it was
  used, rename its row:
  `update supabase_migrations.schema_migrations set version = '<file version>', name = '<name>' where version = '<recorded>';`
- Write a migration so a second run does no harm (guarded updates,
  `IF NOT EXISTS`, `DROP … IF EXISTS` before `CREATE POLICY`).
