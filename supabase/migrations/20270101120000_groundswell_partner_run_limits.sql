-- Groundswell: a daily limit on the runs a partner starts, kept in the database.
--
-- Partners start runs themselves (adding a customer, queueing an audit, or a
-- phase from a customer's page), and each run spends money. The only limit
-- was 20 a day counted in a server instance's memory, so it started over with
-- every new instance, and staff could not change it for one partner.
--
-- - groundswell_partners.daily_run_limit: how many runs the partner may start
--   in any 24 hours, 0 to 50; NULL is the default the code passes (20). Staff
--   edit it at /groundswell/admin/partners.
-- - groundswell_partner_runs: one row per run a partner started. Phases the
--   engine queues by itself, and runs staff start, are not in it.
-- - claim_partner_run: checks and records in one transaction, one partner at a
--   time, so two clicks cannot both take the last run. It answers the claim's
--   id, or no id with when the next run frees up (NULL at a limit of 0). The
--   caller deletes the claim when the run could not be queued after all.
--
-- Additive: until this is applied the code keeps the in-memory limit.

ALTER TABLE groundswell_partners
  ADD COLUMN IF NOT EXISTS daily_run_limit int CHECK (daily_run_limit IS NULL OR daily_run_limit BETWEEN 0 AND 50);

CREATE TABLE IF NOT EXISTS groundswell_partner_runs (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  partner_id uuid NOT NULL REFERENCES groundswell_partners(id) ON DELETE CASCADE,
  started_at timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS groundswell_partner_runs_partner_idx ON groundswell_partner_runs (partner_id, started_at);

-- Only the service role (the api/groundswell/* routes) reads or writes it.
ALTER TABLE groundswell_partner_runs ENABLE ROW LEVEL SECURITY;
REVOKE ALL ON groundswell_partner_runs FROM anon, authenticated;

CREATE OR REPLACE FUNCTION claim_partner_run(p_partner_id uuid, p_default_limit int)
RETURNS TABLE (claim_id uuid, run_limit int, resets_at timestamptz)
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  cap int;
  used int;
  claimed uuid;
  frees timestamptz;
BEGIN
  -- One partner's claims at a time: a second click waits here and then counts the first.
  PERFORM pg_advisory_xact_lock(hashtext('groundswell_partner_run'), hashtext(p_partner_id::text));

  SELECT COALESCE(p.daily_run_limit, p_default_limit) INTO cap FROM groundswell_partners p WHERE p.id = p_partner_id;
  IF NOT FOUND THEN
    RAISE EXCEPTION 'No such partner.';
  END IF;

  -- Rows past the window count for nothing.
  DELETE FROM groundswell_partner_runs r WHERE r.partner_id = p_partner_id AND r.started_at <= now() - interval '24 hours';
  SELECT count(*) INTO used FROM groundswell_partner_runs r WHERE r.partner_id = p_partner_id;

  IF used >= cap THEN
    -- The run whose leaving brings the count under the limit: the oldest, or a later one after the limit was lowered.
    IF cap > 0 THEN
      SELECT r.started_at + interval '24 hours' INTO frees
        FROM groundswell_partner_runs r
       WHERE r.partner_id = p_partner_id
       ORDER BY r.started_at
      OFFSET used - cap
       LIMIT 1;
    END IF;
    RETURN QUERY SELECT NULL::uuid, cap, frees;
    RETURN;
  END IF;

  INSERT INTO groundswell_partner_runs (partner_id) VALUES (p_partner_id) RETURNING id INTO claimed;
  RETURN QUERY SELECT claimed, cap, NULL::timestamptz;
END;
$$;

REVOKE ALL ON FUNCTION claim_partner_run(uuid, int) FROM public, anon, authenticated;
GRANT EXECUTE ON FUNCTION claim_partner_run(uuid, int) TO service_role;
