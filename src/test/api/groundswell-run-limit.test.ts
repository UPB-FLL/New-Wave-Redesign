import { beforeEach, describe, expect, it, vi } from 'vitest';
import { fakeSupabase } from './fixtures/fakeSupabase';

const mocks = vi.hoisted(() => ({ partner: null as { id: string; company: string; email: string } | null, adminUser: vi.fn(), client: null as unknown }));
vi.mock('../../../api/_lib/groundswell/partners', async (original) => ({
  ...(await original<object>()),
  resolvePartner: async () => mocks.partner,
  requirePartner: async () => mocks.partner,
  notifyNewPartnerAudit: async () => {},
}));
vi.mock('../../../api/_lib/adminKey', async (original) => ({ ...(await original<object>()), adminUser: mocks.adminUser, requireAdmin: async () => true }));
vi.mock('../../../api/_lib/supabaseAdmin', () => ({ getSupabaseAdmin: () => mocks.client, isSupabaseConfigured: () => true }));
vi.mock('../../../api/_lib/groundswell/background', () => ({ runWorkerInBackground: () => {}, FUNCTION_SECONDS: 300 }));

import type { ApiRequest, ApiResponse } from '../../../api/_lib/http';
import { claimPartnerRun, limitReached, untilText } from '../../../api/_lib/groundswell/runLimit';
import audits from '../../../api/groundswell/partner-audits';
import customers from '../../../api/groundswell/partner-customers';
import partners from '../../../api/groundswell/partners';
import workspace from '../../../api/groundswell/workspace';
import { DEFAULT_DAILY_RUNS } from '../../lib/groundswellValidation';

/**
 * The daily limit on the runs a partner starts. claim_partner_run itself
 * (migration 20270101120000) is SQL; the stand-in below answers as it does.
 */

type Row = Record<string, unknown>;
const C1 = '11111111-1111-4111-8111-111111111111';
const IN_FOUR_HOURS = () => new Date(Date.now() + 4 * 3_600_000).toISOString();

const claimFn = (args: Row, tables: Record<string, Row[]>) => {
  const partner = tables.groundswell_partners.find((p) => p.id === args.p_partner_id)!;
  const limit = (partner.daily_run_limit as number | null) ?? (args.p_default_limit as number);
  const runs = (tables.groundswell_partner_runs ??= []);
  const used = runs.filter((r) => r.partner_id === partner.id).length;
  if (used >= limit) return [{ claim_id: null, run_limit: limit, resets_at: limit ? IN_FOUR_HOURS() : null }];
  const id = `claim-${runs.length + 1}`;
  runs.push({ id, partner_id: partner.id });
  return [{ claim_id: id, run_limit: limit, resets_at: null }];
};

let db: ReturnType<typeof fakeSupabase>;
let n = 0;
function seed(limit: number | null, missing: Record<string, string[]> = {}, functions = { claim_partner_run: claimFn }) {
  const id = `p-${++n}`; // a fresh partner, so the in-memory fallback starts at zero
  mocks.partner = { id, company: 'Reef Agency', email: 'sam@reef.example' };
  db = fakeSupabase(
    {
      groundswell_partners: [{ id, company: 'Reef Agency', email: 'sam@reef.example', status: 'active', password_hash: 'x', daily_run_limit: limit }],
      groundswell_partner_runs: [],
      groundswell_customers: [{ id: C1, partner_id: id, business_name: 'Harbor Auto', city: 'Miami', website: 'https://harbor.example', instagram: null, competitors: [], notes: null, created_at: '2026-10-01T00:00:00Z', updated_at: '2026-10-01T00:00:00Z' }],
      marketing_audits: [],
    },
    missing,
    functions as never
  );
  mocks.client = db.client;
  return id;
}

async function call(route: (req: ApiRequest, res: ApiResponse) => Promise<unknown>, method: string, body?: unknown) {
  const res = {
    statusCode: 0,
    body: {} as Record<string, unknown>,
    setHeader() {},
    status(code: number) {
      this.statusCode = code;
      return this;
    },
    json(payload: unknown) {
      this.body = payload as Record<string, unknown>;
      return this;
    },
  };
  await route({ method, body, query: {}, headers: { authorization: 'Bearer session', 'x-forwarded-for': `10.9.0.${++n % 250}` } } as unknown as ApiRequest, res as unknown as ApiResponse);
  return res;
}
const business = (name: string) => ({ business_name: name, website: `https://${name.toLowerCase().replace(/\W/g, '')}.example` });
const runs = () => db.tables.groundswell_partner_runs;

beforeEach(() => mocks.adminUser.mockReset().mockResolvedValue(null));

describe('a partner’s daily run limit', () => {
  it('is one count for adding a customer, queueing an audit and starting a phase', async () => {
    seed(2);
    expect((await call(customers, 'POST', business('Bay Bikes'))).statusCode).toBe(201);
    expect((await call(workspace, 'POST', { customer: C1, phase: 'audit' })).statusCode).toBe(201);
    const queued = db.tables.marketing_audits.length;
    const third = await call(audits, 'POST', business('Tide Cafe'));
    expect(third.statusCode).toBe(429);
    expect(third.body.error).toBe('You’ve started all 2 runs your account allows in 24 hours. The next one frees up in about 4 hours.');
    expect((await call(customers, 'POST', business('Tide Cafe'))).statusCode).toBe(429);
    // Refused before anything is written: no customer left without an audit.
    expect(db.tables.marketing_audits).toHaveLength(queued);
    expect(db.tables.groundswell_customers.map((c) => c.business_name)).toEqual(['Harbor Auto', 'Bay Bikes']);
  });

  it('counts only runs that were queued: bad details, a refused insert and a phase that cannot start cost nothing', async () => {
    seed(1, { marketing_audits: ['brand_color'] });
    expect((await call(audits, 'POST', { business_name: 'X' })).statusCode).toBe(400);
    expect((await call(audits, 'POST', { ...business('Tide Cafe'), brand_color: '#0B3D5C' })).statusCode).toBe(503);
    expect((await call(customers, 'POST', { ...business('Tide Cafe'), brand_color: '#0B3D5C' })).statusCode).toBe(400);
    expect((await call(workspace, 'POST', { customer: C1, phase: 'competitors' })).statusCode).toBe(409);
    expect(runs()).toEqual([]);
    expect((await call(audits, 'POST', business('Tide Cafe'))).statusCode).toBe(201);
    expect(runs()).toHaveLength(1);
  });

  it('does not count the runs staff start, even at a partner’s limit', async () => {
    seed(0);
    expect((await call(workspace, 'POST', { customer: C1, phase: 'audit' })).body.error).toBe('Starting runs is turned off for your account. Ask us to turn it on.');
    mocks.partner = null;
    mocks.adminUser.mockResolvedValue({ id: 'u1', email: 'josh@newwaveitfl.com' });
    expect((await call(workspace, 'POST', { customer: C1, phase: 'audit' })).statusCode).toBe(201);
    expect(runs()).toEqual([]);
  });

  it('starts nothing when the count cannot be read, and keeps the in-memory default before the migration', async () => {
    const id = seed(null, {}, { claim_partner_run: (() => { throw new Error('connection reset'); }) as never });
    const unread = await call(audits, 'POST', business('Tide Cafe'));
    expect(unread).toMatchObject({ statusCode: 503, body: { error: expect.not.stringMatching(/connection/) } });
    expect(db.tables.marketing_audits).toEqual([]);

    seed(null, {}, {} as never);
    const client = db.client as never;
    for (let i = 0; i < DEFAULT_DAILY_RUNS; i++) expect((await claimPartnerRun(client, `${id}-before`)).ok).toBe(true);
    expect(await claimPartnerRun(client, `${id}-before`)).toMatchObject({ ok: false, status: 429 });
  });

  it('says when the next run frees up in plain words', () => {
    const now = Date.parse('2027-01-01T12:00:00Z');
    expect(untilText('2027-01-01T12:00:30Z', now)).toBe('in 1 minute');
    expect(untilText('2027-01-01T12:40:00Z', now)).toBe('in 40 minutes');
    expect(untilText('2027-01-01T13:10:00Z', now)).toBe('in about 1 hour');
    expect(limitReached(1, '2027-01-02T09:00:00Z', now)).toBe('You’ve started the 1 run your account allows in 24 hours. The next one frees up in about 21 hours.');
  });
});

describe('staff set the limit', () => {
  it('saves a whole number from 0 to 50, or null for the default, and refuses anything else', async () => {
    const id = seed(null);
    const set = (daily_run_limit: unknown) => call(partners, 'PATCH', { id, action: 'limits', daily_run_limit });
    expect((await set(3)).body.partner).toMatchObject({ id, daily_run_limit: 3 });
    expect((await set(0)).body.partner).toMatchObject({ daily_run_limit: 0 });
    expect((await set(null)).body.partner).toMatchObject({ daily_run_limit: null });
    for (const bad of [-1, 51, 2.5, '4', '', undefined]) expect((await set(bad)).statusCode, String(bad)).toBe(400);
  });

  it('lists partners and says what is missing before the migration', async () => {
    const id = seed(null, { groundswell_partners: ['daily_run_limit'] });
    expect((await call(partners, 'GET')).body.partners).toHaveLength(1);
    expect((await call(partners, 'PATCH', { id, action: 'limits', daily_run_limit: 3 })).statusCode).toBe(503);
  });
});
