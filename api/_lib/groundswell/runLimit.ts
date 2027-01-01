import type { SupabaseClient } from '@supabase/supabase-js';
import { DEFAULT_DAILY_RUNS } from '../../../src/lib/groundswellValidation.js';
import { rateLimit } from '../http.js';

/**
 * The daily limit on the runs a partner starts: adding a customer, queueing an
 * audit, or starting a phase from a customer's page (one limit for all three).
 * Phases the engine queues by itself and runs staff start are not counted.
 *
 * The count is in the database (claim_partner_run, migration 20270101120000):
 * groundswell_partners.daily_run_limit runs in any 24 hours, or
 * DEFAULT_DAILY_RUNS. Claim right before queueing, and release the claim when
 * the run could not be queued. Before the migration the limit is the default,
 * counted in this instance's memory, as it was.
 */

const DAY_MS = 24 * 60 * 60_000;

export type RunClaim = { ok: true; release: () => Promise<void> } | { ok: false; status: number; error: string };

const missingFunction = (error: { message?: string; code?: string }) => /could not find the function|function .* does not exist|PGRST202|42883/i.test(`${error.message ?? ''} ${error.code ?? ''}`);

/** "in about 3 hours", "in 40 minutes": when a run frees up, without naming a time zone. */
export function untilText(resetsAt: string, now = Date.now()): string {
  const minutes = Math.max(1, Math.ceil((Date.parse(resetsAt) - now) / 60_000));
  if (minutes < 60) return `in ${minutes} minute${minutes === 1 ? '' : 's'}`;
  const hours = Math.round(minutes / 60);
  return `in about ${hours} hour${hours === 1 ? '' : 's'}`;
}

/** What a partner at its limit is told. */
export function limitReached(limit: number, resetsAt: string | null, now = Date.now()): string {
  if (limit === 0) return 'Starting runs is turned off for your account. Ask us to turn it on.';
  return `You’ve started ${limit === 1 ? 'the 1 run' : `all ${limit} runs`} your account allows in 24 hours. The next one frees up ${resetsAt ? untilText(resetsAt, now) : 'tomorrow'}.`;
}

export async function claimPartnerRun(db: SupabaseClient, partnerId: string): Promise<RunClaim> {
  const { data, error } = await db.rpc('claim_partner_run', { p_partner_id: partnerId, p_default_limit: DEFAULT_DAILY_RUNS });
  if (error && missingFunction(error)) {
    if (rateLimit(`gs-partner-submit:${partnerId}`, DEFAULT_DAILY_RUNS, DAY_MS)) return { ok: true, release: async () => {} };
    return { ok: false, status: 429, error: limitReached(DEFAULT_DAILY_RUNS, null) };
  }
  const row = (Array.isArray(data) ? data[0] : data) as { claim_id: string | null; run_limit: number; resets_at: string | null } | null | undefined;
  if (error || !row) {
    // The limit is what keeps a run's cost in bounds, so an unread count starts nothing.
    console.error('Partner run limit could not be read:', error?.message ?? 'no row');
    return { ok: false, status: 503, error: 'Could not check how many runs you have left today. Try again in a minute.' };
  }
  if (!row.claim_id) return { ok: false, status: 429, error: limitReached(row.run_limit, row.resets_at) };
  const claim = row.claim_id;
  return {
    ok: true,
    release: async () => {
      const gone = await db.from('groundswell_partner_runs').delete().eq('id', claim);
      if (gone.error) console.error('A partner run that did not start still counts:', gone.error.message);
    },
  };
}
