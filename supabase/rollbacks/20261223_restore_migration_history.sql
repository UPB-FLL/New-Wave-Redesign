-- Exact restore for supabase/repairs/20261223_migration_history_to_repo_versions.sql
-- (never applied on its own): puts production's migration history back as it
-- was before the rewrite, from the backup taken first. Run with execute_sql.
-- Afterwards the Supabase check on main fails again with "Remote migration
-- versions not found in local migrations directory", as it did before.

begin;
delete from supabase_migrations.schema_migrations;
insert into supabase_migrations.schema_migrations
  select * from supabase_migrations.schema_migrations_backup_20261223;
commit;
