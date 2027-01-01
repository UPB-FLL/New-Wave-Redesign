import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { fakeSupabase } from './fixtures/fakeSupabase';

/**
 * The operations agent: what it sees (collectors), what it keeps (the issue
 * table and its lessons), what it proposes (the model held to the registry,
 * or the rule), what it may do (resolvers), the 4-hour report with its
 * approval links, and the route from the email to the applied change.
 */

const db = vi.hoisted(() => ({ current: null as ReturnType<typeof import('./fixtures/fakeSupabase').fakeSupabase> | null }));
const who = vi.hoisted(() => ({ adminUser: vi.fn() }));
const background = vi.hoisted(() => ({ runWorkerInBackground: vi.fn() }));
const readiness = vi.hoisted(() => ({ readinessChecks: vi.fn() }));
const waitUntil = vi.hoisted(() => vi.fn());

vi.mock('../../../api/_lib/supabaseAdmin', () => ({ isSupabaseConfigured: () => true, getSupabaseAdmin: () => db.current!.client }));
vi.mock('../../../api/_lib/adminKey', async (original) => ({ ...(await original<object>()), adminUser: who.adminUser }));
vi.mock('../../../api/_lib/groundswell/background', () => ({ runWorkerInBackground: background.runWorkerInBackground, FUNCTION_SECONDS: 300 }));
vi.mock('../../../api/_lib/groundswell/readiness', async (original) => ({ ...(await original<object>()), readinessChecks: readiness.readinessChecks }));
vi.mock('@vercel/functions', () => ({ waitUntil }));

import handler, { externalObservations } from '../../../api/groundswell/agent';
import { decide, runAgentPass, verifyResolutions, type Sender } from '../../../api/_lib/groundswell/agent/agent';
import { COLLECTORS, collectAll, errorKey, headwayCollector, runsCollector } from '../../../api/_lib/groundswell/agent/collectors';
import { allowedResolvers, checkProposal, priorAdvice, proposeAll, ruleProposal } from '../../../api/_lib/groundswell/agent/propose';
import type { Consultation } from '../../../api/_lib/groundswell/agent/consult';
import { approvalUrl, buildReport, decisionPage } from '../../../api/_lib/groundswell/agent/report';
import { checkLearnings, normalizeUrl, researchOrder, researchTopics, sameStory, titleWords, topicsFromEnv, DEFAULT_TOPICS } from '../../../api/_lib/groundswell/agent/research';
import { sourceKind, withSource } from '../../../api/_lib/groundswell/agent/learningSources';
import { parseJsonObject } from '../../../api/_lib/groundswell/agent/consult';
import { RESOLVERS, applicableResolvers, resolverByKey } from '../../../api/_lib/groundswell/agent/resolvers';
import { unverifiedCompetitors } from '../../../api/_lib/groundswell/agent/collectors';
import { foldObservations, issueForToken, readConsultations, readIssues, readLearnings, readLessons, summarizeLessons } from '../../../api/_lib/groundswell/agent/store';
import type { CollectResult, Db, IssueRow, LearningRow, Observation } from '../../../api/_lib/groundswell/agent/types';
import type { ApiRequest, ApiResponse } from '../../../api/_lib/http';

const fake = () => db.current!.client as unknown as Db;
const NOW = new Date('2026-10-27T04:00:00Z');
const AUDIT = '4afe409b-a2b0-4d82-b1a6-df2fc3c2dbaa';
const AUDIT_2 = '5bfe409b-a2b0-4d82-b1a6-df2fc3c2dbab';
const ACTION = '7cfe409b-a2b0-4d82-b1a6-df2fc3c2dbac';
const hoursAgo = (h: number) => new Date(NOW.getTime() - h * 3_600_000).toISOString();

const failedRun = () => ({
  marketing_audits: [
    { id: AUDIT, business_name: 'Uncommon Path Brewing', status: 'failed', error: 'GEO developer brief (Markdown) failed: Could not store the brief: mime type text/markdown; charset=utf-8 is not supported', phase: 'audit', customer_id: 'c1', partner_id: null, updated_at: hoursAgo(2), created_at: hoursAgo(5), started_at: hoursAgo(5) },
    { id: AUDIT_2, business_name: 'Wildly Primal', status: 'done', error: null, phase: 'audit', customer_id: 'c2', partner_id: null, updated_at: hoursAgo(20), created_at: hoursAgo(30), started_at: hoursAgo(30) },
  ],
  marketing_audit_steps: [
    { audit_id: AUDIT, step: 'deliver_summary', position: 20, status: 'done', attempts: 1, error: null, finished_at: hoursAgo(2) },
    { audit_id: AUDIT, step: 'deliver_geo', position: 21, status: 'failed', attempts: 3, error: 'Could not store the brief: mime type text/markdown; charset=utf-8 is not supported', finished_at: hoursAgo(2) },
    { audit_id: AUDIT, step: 'deliver_finish', position: 22, status: 'pending', attempts: 0, error: null, finished_at: null },
    { audit_id: AUDIT, step: 'social', position: 5, status: 'skipped', attempts: 3, error: 'ScrapeCreators has run out of credits (HTTP 402), so its reads are paused.', finished_at: hoursAgo(4) },
    { audit_id: AUDIT_2, step: 'social', position: 5, status: 'skipped', attempts: 3, error: 'ScrapeCreators has run out of credits (HTTP 402: "insufficient credits"), so its reads are paused.', finished_at: hoursAgo(25) },
    { audit_id: AUDIT_2, step: 'keywords', position: 4, status: 'skipped', attempts: 3, error: 'Keyword Planner: the customer id 123-456-7890 cannot be read.', finished_at: hoursAgo(25) },
  ],
  groundswell_headway_actions: [{ id: ACTION, customer_id: 'c1', service: 'social-media', title: 'Post the Tuesday reel', status: 'failed', error: 'Instagram refused the media (code 36003).', attempts: 3, blocked_by: null, updated_at: hoursAgo(1) }],
});

function makeRes() {
  return {
    statusCode: 0,
    body: undefined as unknown,
    headers: {} as Record<string, string>,
    setHeader(name: string, value: string) {
      this.headers[name] = value;
    },
    status(code: number) {
      this.statusCode = code;
      return this;
    },
    json(body: unknown) {
      this.body = body;
      return this;
    },
    send(body: string) {
      this.body = body;
      return this;
    },
  };
}
const asRes = (r: ReturnType<typeof makeRes>) => r as unknown as ApiResponse;
const staff = (over: Partial<ApiRequest> = {}): ApiRequest => ({ method: 'GET', headers: { 'x-admin-key': 'secret' }, query: {}, ...over });

const sent: { to: string; subject: string; html: string; text: string }[] = [];
const sender: Sender = async (m) => {
  sent.push(m);
  return { id: 'email-1', error: null };
};
const noLive: CollectResult[] = [];
const collectorsOf = (...names: string[]) => COLLECTORS.filter((c) => names.includes(c.name));

beforeEach(() => {
  // The passes are given NOW but the route reads the clock: on the real one the report's 7-day links are long dead.
  vi.useFakeTimers({ toFake: ['Date'] });
  vi.setSystemTime(NOW);
  process.env.ADMIN_API_KEY = 'secret';
  delete process.env.OPENAI_API_KEY;
  db.current = fakeSupabase(failedRun());
  who.adminUser.mockReset();
  who.adminUser.mockResolvedValue({ id: 'u1', email: 'josh@newwaveitfl.com' });
  background.runWorkerInBackground.mockReset();
  readiness.readinessChecks.mockReset();
  readiness.readinessChecks.mockResolvedValue([{ key: 'composio:serpapi', label: 'SerpApi', ok: false, required: false, detail: 'The active account answers 401.' }, { key: 'OPENAI_API_KEY', label: 'OpenAI', ok: true, required: true, detail: 'Answered.' }]);
  waitUntil.mockReset();
  sent.length = 0;
  void noLive;
});
afterEach(() => vi.useRealTimers());

describe('collectors', () => {
  it('reads failed runs, skipped data steps grouped by fault, and failed Headway actions', async () => {
    const runs = await runsCollector.collect({ db: fake(), now: NOW, deadline: Infinity });
    const kinds = runs.map((o) => `${o.kind}:${o.fingerprint}`);
    expect(kinds).toContain(`run_failed:runs:run_failed:${AUDIT}`);
    const failed = runs.find((o) => o.kind === 'run_failed')!;
    expect(failed.title).toBe('Uncommon Path Brewing: the audit run failed at "GEO developer brief (Markdown)"');
    expect(failed.subject).toMatchObject({ audit_id: AUDIT, step: 'deliver_geo', business: 'Uncommon Path Brewing' });
    expect(failed.detail).toContain('text/markdown');
    // The two ScrapeCreators refusals share one issue (their numbers and quotes differ); the Keyword Planner one is its own.
    const skipped = runs.filter((o) => o.kind === 'step_skipped');
    expect(skipped).toHaveLength(2);
    const social = skipped.find((o) => o.subject.step === 'social')!;
    expect(social.title).toBe('"Instagram and Facebook" was skipped on 1 delivered run');
    expect(social.evidence).toMatchObject({ runs: 1, businesses: ['Wildly Primal'] });

    const headway = await headwayCollector.collect({ db: fake(), now: NOW, deadline: Infinity });
    expect(headway).toHaveLength(1);
    expect(headway[0]).toMatchObject({ kind: 'action_failed', fingerprint: `headway:action_failed:${ACTION}`, subject: { action_id: ACTION, action_title: 'Post the Tuesday reel' } });
  });

  it('sees a run that has not moved for hours and one that waited an hour in the queue', async () => {
    db.current = fakeSupabase({
      marketing_audits: [
        { id: AUDIT, business_name: 'Stalled Co', status: 'running', error: null, phase: 'competitors', updated_at: hoursAgo(3), created_at: hoursAgo(6), started_at: hoursAgo(6) },
        { id: AUDIT_2, business_name: 'Queued Co', status: 'queued', error: null, phase: 'audit', updated_at: hoursAgo(2), created_at: hoursAgo(2), started_at: null },
      ],
      marketing_audit_steps: [{ audit_id: AUDIT, step: 'maps', position: 2, status: 'running', attempts: 1, error: null, finished_at: null }],
    });
    const runs = await runsCollector.collect({ db: fake(), now: NOW, deadline: Infinity });
    expect(runs.map((o) => o.kind).sort()).toEqual(['run_queued_long', 'run_stalled']);
    expect(runs.find((o) => o.kind === 'run_stalled')!.title).toBe('Stalled Co: the competitors run has not moved for 3 hours');
  });

  it('errorKey strips ids, numbers and quoted names so the same fault shares an issue', () => {
    expect(errorKey('ScrapeCreators has run out of credits (HTTP 402: "insufficient credits")')).toBe(errorKey('ScrapeCreators has run out of credits (HTTP 402)'));
    expect(errorKey('Keyword Planner: the customer id 123-456 cannot be read')).not.toBe(errorKey('ScrapeCreators has run out of credits'));
  });

  it('a collector that throws is reported, not fatal, and the others still answer', async () => {
    db.current = fakeSupabase(failedRun(), { groundswell_headway_actions: ['*'] });
    const results = await collectAll({ db: fake(), now: NOW, deadline: Infinity }, collectorsOf('runs', 'headway'));
    expect(results.find((r) => r.source === 'headway')).toEqual({ source: 'headway', observations: [] });
    expect(results.find((r) => r.source === 'runs')!.observations.length).toBeGreaterThan(0);
    readiness.readinessChecks.mockRejectedValue(new Error('Composio timed out'));
    const live = await collectAll({ db: fake(), now: NOW, deadline: Infinity }, collectorsOf('readiness'));
    expect(live[0]).toMatchObject({ source: 'readiness', error: 'Composio timed out' });
  });

  it('the live checks become issues only where a service does not answer', async () => {
    const live = await collectAll({ db: fake(), now: NOW, deadline: Infinity }, collectorsOf('readiness'));
    expect(live[0].observations).toEqual([expect.objectContaining({ kind: 'service_optional', fingerprint: 'readiness:composio:serpapi', title: 'SerpApi is not answering', severity: 'warning' })]);
  });
});

describe('memory', () => {
  const obs = (over: Partial<Observation> = {}): Observation => ({ source: 'runs', kind: 'run_failed', fingerprint: `runs:run_failed:${AUDIT}`, severity: 'error', title: 'A run failed', detail: 'why', subject: { audit_id: AUDIT, step: 'deliver_geo' }, ...over });
  const pass = (observations: Observation[], sources = ['runs']) => sources.map((source) => ({ source, observations: observations.filter((o) => o.source === source) }));

  it('opens, counts, clears, and reopens with a lesson when a resolved issue comes back', async () => {
    const client = fake();
    const first = await foldObservations(client, pass([obs()]), NOW);
    expect(first.opened).toEqual([`runs:run_failed:${AUDIT}`]);
    const again = await foldObservations(client, pass([obs({ detail: 'why, again' })]), new Date(NOW.getTime() + 1000));
    expect(again.seen).toHaveLength(1);
    let [row] = await readIssues(client);
    expect(row).toMatchObject({ status: 'open', occurrences: 2, detail: 'why, again' });

    // Gone on its own: cleared, counted as held.
    const gone = await foldObservations(client, pass([]), new Date(NOW.getTime() + 2000));
    expect(gone.cleared).toHaveLength(1);
    [row] = await readIssues(client);
    expect(row.status).toBe('resolved');
    expect(row.outcome).toMatchObject({ ok: true, verified: 'worked' });

    // A source whose collector failed clears nothing.
    await foldObservations(client, [{ source: 'runs', observations: [obs()], error: undefined }], new Date(NOW.getTime() + 3000));
    const unread = await foldObservations(client, [{ source: 'runs', observations: [], error: 'down' }], new Date(NOW.getTime() + 4000));
    expect(unread.cleared).toEqual([]);
    expect(unread.unread).toEqual(['runs']);
    [row] = await readIssues(client);
    expect(row.status).toBe('open');
    expect(row.recurrences).toBe(1);
  });

  it('a resolution that was applied and then the issue came back is a failed lesson', async () => {
    const client = fake();
    await foldObservations(client, pass([obs()]), NOW);
    let [row] = await readIssues(client);
    const resolver = resolverByKey('requeue_step')!;
    await client.from('groundswell_agent_issues').update({ status: 'resolved', resolved_at: NOW.toISOString(), proposal: { resolver: resolver.key, summary: '', cause: '', rationale: '', confidence: 'medium', by: 'rule' }, outcome: { ok: true, note: 'queued', verified: null } }).eq('id', row.id);
    const back = await foldObservations(client, pass([obs()]), new Date(NOW.getTime() + 60_000));
    expect(back.reopened).toHaveLength(1);
    [row] = await readIssues(client);
    expect(row).toMatchObject({ status: 'open', recurrences: 1, proposal: null });
    const lessons = summarizeLessons(await readLessons(client));
    expect(lessons).toEqual([expect.objectContaining({ source: 'runs', kind: 'run_failed', resolver: 'requeue_step', worked: 0, failed: 1 })]);
  });

  it('history no newer than the decision is the same sighting; a newer event is a recurrence', async () => {
    const client = fake();
    const seen = obs({ kind: 'step_skipped', fingerprint: 'runs:step_skipped:social:credits', subject: { step: 'social' }, observed_at: hoursAgo(25) });
    await foldObservations(client, pass([seen]), NOW);
    let [row] = await readIssues(client);
    await client.from('groundswell_agent_issues').update({ status: 'proposed', proposal: { resolver: 'acknowledge', summary: '', cause: '', rationale: '', confidence: 'medium', by: 'rule' } }).eq('id', row.id);
    [row] = await readIssues(client);
    await decide(client, row, 'approve', 'staff:josh', NOW);
    expect((await readIssues(client))[0].status).toBe('resolved');
    const same = await foldObservations(client, pass([seen]), new Date(NOW.getTime() + 4 * 3_600_000));
    expect(same.reopened).toEqual([]);
    expect((await readIssues(client))[0].status).toBe('resolved');
    const newer = await foldObservations(client, pass([{ ...seen, observed_at: new Date(NOW.getTime() + 3_600_000).toISOString() }]), new Date(NOW.getTime() + 8 * 3_600_000));
    expect(newer.reopened).toHaveLength(1);
    expect(summarizeLessons(await readLessons(client))).toEqual([expect.objectContaining({ resolver: 'acknowledge', failed: 1 })]);
  });

  it('a dismissed issue stays quiet for a week and is reopened after', async () => {
    const client = fake();
    await foldObservations(client, pass([obs()]), NOW);
    const [row] = await readIssues(client);
    await decide(client, row, 'dismiss', 'staff:josh', NOW);
    const quiet = await foldObservations(client, pass([obs()]), new Date(NOW.getTime() + 24 * 3_600_000));
    expect(quiet.seen).toEqual([]);
    expect(quiet.reopened).toEqual([]);
    const later = await foldObservations(client, pass([obs()]), new Date(NOW.getTime() + 8 * 24 * 3_600_000));
    expect(later.reopened).toHaveLength(1);
  });
});

describe('proposals', () => {
  const issue = (over: Partial<IssueRow> = {}): IssueRow => ({
    id: 'i1', fingerprint: `runs:run_failed:${AUDIT}`, source: 'runs', kind: 'run_failed', severity: 'error', title: 'A run failed', detail: 'The brief could not be stored.', subject: { audit_id: AUDIT, step: 'deliver_geo', business: 'Uncommon Path Brewing', step_label: 'GEO developer brief' }, evidence: {},
    status: 'open', first_seen: NOW.toISOString(), last_seen: NOW.toISOString(), occurrences: 1, recurrences: 0, proposal: null, proposed_at: null, approval_token_hash: null, approval_expires_at: null, decided_by: null, decided_at: null, resolved_at: null, outcome: null, reported_at: null, muted_until: null, created_at: NOW.toISOString(), updated_at: NOW.toISOString(), ...over,
  });

  it('the registry decides what applies; the lessons rule a resolver out after two failures with no success', () => {
    expect(applicableResolvers(issue()).map((r) => r.key)).toEqual(['requeue_step']);
    expect(applicableResolvers(issue({ kind: 'run_held' })).map((r) => r.key)).toEqual(['release_review', 'recheck_review']);
    expect(applicableResolvers(issue({ source: 'headway', kind: 'action_failed', subject: { action_id: ACTION } })).map((r) => r.key)).toEqual(['retry_action']);
    expect(applicableResolvers(issue({ source: 'readiness', kind: 'service_optional', subject: {} })).map((r) => r.key)).toEqual(['acknowledge']);
    expect(applicableResolvers(issue({ subject: {} }))).toEqual([]);
    const ruledOut = [{ source: 'runs', kind: 'run_failed', resolver: 'requeue_step', worked: 0, failed: 2, last: 'x' }];
    expect(allowedResolvers(issue(), ruledOut)).toEqual([]);
    expect(allowedResolvers(issue(), [{ ...ruledOut[0], worked: 1 }]).map((r) => r.key)).toEqual(['requeue_step']);
  });

  it('the rule proposes the first allowed resolver, or a developer brief', () => {
    expect(ruleProposal(issue(), [])).toMatchObject({ resolver: 'requeue_step', confidence: 'medium', by: 'rule' });
    const p = ruleProposal(issue({ subject: {}, recurrences: 2 }), []);
    expect(p.resolver).toBe('needs_developer');
    expect(p.brief).toContain('Source runs, kind run_failed');
  });

  it('an advisor’s answer is kept only within the rules, and a rejection says why', () => {
    const allowed = applicableResolvers(issue());
    const invented = checkProposal(issue(), { id: 'i1', resolver: 'delete_everything', rationale: 'because', confidence: 'high' }, allowed);
    expect(invented.proposal).toBeNull();
    expect(invented.reason).toBe('Named "delete_everything", which is not an allowed resolver for this issue (allowed: requeue_step, needs_developer, none).');
    expect(checkProposal(issue(), { id: 'i1', resolver: 'requeue_step', rationale: '', confidence: 'high' }, allowed)).toEqual({ proposal: null, reason: 'No rationale was given.' });
    expect(checkProposal(issue(), { id: 'i1', resolver: 'requeue_step', summary: 'The brief file could not be saved.', cause: 'A file type the storage refuses.', rationale: 'The storage rule was fixed; a retry stores it.', confidence: 'certain' }, allowed).proposal).toMatchObject({ resolver: 'requeue_step', confidence: 'low', by: 'claude' });
    expect(checkProposal(issue(), { id: 'i1', resolver: 'needs_developer', rationale: 'Code change.', confidence: 'high', brief: 'Look at geoDelivery.ts' }, allowed).proposal).toMatchObject({ resolver: 'needs_developer', brief: 'Look at geoDelivery.ts' });
  });

  const answered = (proposals: unknown[], over: Partial<Consultation> = {}): Consultation => ({ model: 'claude-opus-5-5', text: JSON.stringify({ proposals }), parsed: { proposals }, usage: { input_tokens: 1200, output_tokens: 300, cache_read_input_tokens: 900 }, latency_ms: 2100, stop_reason: 'end_turn', error: null, ...over });

  it('asks Claude once with the allowed keys, logs the ask with what was kept or rejected, and falls back to the rule for anything it got wrong', async () => {
    const consult = vi.fn().mockResolvedValue(answered([{ id: 'i1', resolver: 'requeue_step', summary: 'S', cause: 'C', rationale: 'R', confidence: 'high' }, { id: 'i2', resolver: 'retry_action', rationale: 'wrong kind', confidence: 'high' }]));
    const map = await proposeAll(fake(), [issue(), issue({ id: 'i2', kind: 'run_held' })], [], { consult });
    expect(consult).toHaveBeenCalledTimes(1);
    const question = JSON.parse(consult.mock.calls[0][1]);
    expect(question.issues[0].allowed.map((a: { key: string }) => a.key)).toEqual(['requeue_step']);
    expect(question.prior_advice).toEqual([]);
    expect(map.get('i1')).toMatchObject({ resolver: 'requeue_step', summary: 'S', by: 'claude' });
    expect(map.get('i2')).toMatchObject({ resolver: 'release_review', by: 'rule' });
    const [log] = await readConsultations(fake());
    expect(log).toMatchObject({ advisor: 'claude', model: 'claude-opus-5-5', issue_ids: ['i1', 'i2'], usage: { input_tokens: 1200 }, latency_ms: 2100, error: null });
    expect(log.kept).toEqual({ i1: { kept: true, resolver: 'requeue_step', reason: null }, i2: { kept: false, resolver: 'retry_action', reason: expect.stringContaining('not an allowed resolver') } });
    expect(map.get('i1')!.consultation_id).toBe(log.id);
    expect(map.get('i2')!.consultation_id).toBeUndefined();
  });

  it('a Claude call that fails is logged with its error and the rule proposes', async () => {
    const consult = vi.fn().mockResolvedValue(answered([], { parsed: null, text: '', error: 'Claude is rate-limited right now; the next pass asks again.' }));
    const map = await proposeAll(fake(), [issue()], [], { consult });
    expect(map.get('i1')!.by).toBe('rule');
    expect((await readConsultations(fake()))[0]).toMatchObject({ error: 'Claude is rate-limited right now; the next pass asks again.', kept: { i1: { kept: false } } });
  });

  it('the next ask carries back what Claude advised on the same kinds, whether it was kept, and how it turned out', async () => {
    const consult = vi.fn().mockResolvedValue(answered([{ id: 'i1', resolver: 'requeue_step', summary: 'S', cause: 'C', rationale: 'R', confidence: 'high' }]));
    await proposeAll(fake(), [issue()], [], { consult });
    const [log] = await readConsultations(fake());
    await fake().from('groundswell_agent_consultations').update({ outcomes: { i1: { resolver: 'requeue_step', result: 'failed', note: 'did not hold', at: NOW.toISOString() } } }).eq('id', log.id);
    const advice = priorAdvice(await readConsultations(fake()), [issue({ id: 'i9' })]);
    expect(advice).toEqual([expect.objectContaining({ kind: 'run_failed', advised: expect.objectContaining({ resolver: 'requeue_step', confidence: 'high' }), kept: true, rejected_because: null, outcome: { result: 'failed', note: 'did not hold' } })]);
    // A different kind sees nothing of it.
    expect(priorAdvice(await readConsultations(fake()), [issue({ id: 'i9', kind: 'run_held' })])).toEqual([]);
    await proposeAll(fake(), [issue({ id: 'i9' })], [], { consult, consultations: await readConsultations(fake()) });
    expect(JSON.parse(consult.mock.calls[1][1]).prior_advice).toHaveLength(1);
  });

  it('OpenAI stands in when asked to, under the same rules and the same log', async () => {
    const ask = vi.fn().mockResolvedValue({ proposals: [{ id: 'i1', resolver: 'requeue_step', summary: 'S', cause: 'C', rationale: 'R', confidence: 'medium' }] });
    const map = await proposeAll(fake(), [issue()], [], { ask, advisor: 'openai' });
    expect(map.get('i1')).toMatchObject({ resolver: 'requeue_step', by: 'openai' });
    expect((await readConsultations(fake()))[0]).toMatchObject({ advisor: 'openai', kept: { i1: { kept: true } } });
  });
});

describe('resolvers', () => {
  it('every resolver describes a change and a rollback in words', () => {
    for (const r of RESOLVERS) {
      const d = r.describe({ source: 'runs', kind: 'run_failed', subject: { audit_id: AUDIT, step: 'deliver_geo', business: 'B', step_label: 'GEO brief' }, title: 't' });
      expect(d.change.length).toBeGreaterThan(20);
      expect(d.rollback.length).toBeGreaterThan(10);
    }
  });

  it('requeue_step puts the failed step back and the run to running, then checks whether it held', async () => {
    const client = fake();
    const [issue] = await (async () => {
      await foldObservations(client, [{ source: 'runs', observations: await runsCollector.collect({ db: client, now: NOW, deadline: Infinity }) }], NOW);
      return (await readIssues(client)).filter((i) => i.kind === 'run_failed');
    })();
    const r = resolverByKey('requeue_step')!;
    const result = await r.apply(client, issue);
    expect(result).toMatchObject({ ok: true, wakeWorker: true });
    expect(db.current!.tables.marketing_audits.find((a) => a.id === AUDIT)).toMatchObject({ status: 'running', error: null, completed_at: null });
    expect(db.current!.tables.marketing_audit_steps.find((s) => s.audit_id === AUDIT && s.step === 'deliver_geo')).toMatchObject({ status: 'pending', attempts: 0, error: null });
    expect(await r.verify(client, issue)).toBe('pending');
    await client.from('marketing_audits').update({ status: 'done' }).eq('id', AUDIT);
    expect(await r.verify(client, issue)).toBe('worked');
    // Applied twice: the run is not failed any more, so nothing is touched.
    expect((await r.apply(client, issue)).ok).toBe(false);
  });

  it('retry_action approves a failed Headway action again with its attempts reset', async () => {
    const client = fake();
    const issue = { source: 'headway', kind: 'action_failed', subject: { action_id: ACTION } } as unknown as IssueRow;
    const r = resolverByKey('retry_action')!;
    expect((await r.apply(client, issue)).ok).toBe(true);
    expect(db.current!.tables.groundswell_headway_actions[0]).toMatchObject({ status: 'approved', attempts: 0, error: null });
    await client.from('groundswell_headway_actions').update({ status: 'applied' }).eq('id', ACTION);
    expect(await r.verify(client, issue)).toBe('worked');
  });
});

describe('a pass', () => {
  it('collects, proposes, emails the report with approval links, records it, and stays quiet when nothing changed', async () => {
    const client = fake();
    const report = await runAgentPass(client, { now: NOW, deadline: Infinity, collectors: collectorsOf('runs', 'headway'), send: sender, base: 'https://example.test', to: 'owner@example.test', advisor: 'rule' });
    expect(report.sent).toBe(true);
    // The failed run, the failed action, and the two skipped-step faults (handled outside the app, then checked).
    expect(report.counts).toMatchObject({ approvals: 4, developer: 0 });
    expect(sent).toHaveLength(1);
    const mail = sent[0];
    expect(mail.to).toBe('owner@example.test');
    expect(mail.subject).toBe('GroundSwell agent: 4 resolutions waiting on you (2026-10-27 04:00 UTC)');
    expect(mail.html).toContain('Needs your approval (4)');
    expect(mail.html).toContain('Uncommon Path Brewing: the audit run failed at &quot;GEO developer brief (Markdown)&quot;');
    expect(mail.html).toContain('If it does not help:');
    const links = [...mail.text.matchAll(/Approve: (\S+)/g)].map((m) => m[1]);
    expect(links).toHaveLength(4);
    expect(links[0]).toMatch(/^https:\/\/example\.test\/api\/groundswell\/agent\?token=[A-Za-z0-9_-]+&decision=approve$/);
    // The skipped steps are handled outside the app (credits, keys): the proposal says so and the next pass checks.
    expect(mail.text).toContain('Proposed: Nothing changes in the app: the issue is marked handled');
    const issues = await readIssues(client);
    expect(issues.filter((i) => i.status === 'proposed')).toHaveLength(4);
    expect(issues.every((i) => i.reported_at === NOW.toISOString())).toBe(true);
    expect(db.current!.tables.groundswell_agent_reports[0]).toMatchObject({ to_email: 'owner@example.test', status: 'sent', email_id: 'email-1' });

    // Four hours on, the same four still wait: the report repeats them, with fresh links.
    const repeat = await runAgentPass(client, { now: new Date(NOW.getTime() + 4 * 3_600_000), deadline: Infinity, collectors: collectorsOf('runs', 'headway'), send: sender, base: 'https://example.test', to: 'owner@example.test', advisor: 'rule' });
    expect(repeat.sent).toBe(true);
    expect(sent).toHaveLength(2);
    expect([...sent[1].text.matchAll(/Approve: (\S+)/g)].map((m) => m[1])).not.toEqual(links);

    // Everything decided and nothing new: no email.
    for (const i of await readIssues(client)) await decide(client, i, 'dismiss', 'staff:josh', new Date(NOW.getTime() + 5 * 3_600_000));
    const quiet = await runAgentPass(client, { now: new Date(NOW.getTime() + 8 * 3_600_000), deadline: Infinity, collectors: collectorsOf('runs', 'headway'), send: sender, base: 'https://example.test', to: 'owner@example.test', advisor: 'rule' });
    expect(quiet.sent).toBe(false);
    expect(quiet.reason).toBe('Nothing new since the last report.');
    expect(sent).toHaveLength(2);

    // A day on, still nothing new: the daily all-clear line goes out so silence is never ambiguous.
    const daily = await runAgentPass(client, { now: new Date(NOW.getTime() + 29 * 3_600_000), deadline: Infinity, collectors: collectorsOf('runs', 'headway'), send: sender, base: 'https://example.test', to: 'owner@example.test', advisor: 'rule' });
    expect(daily.sent).toBe(true);
    expect(daily.reason).toBe('Sent the daily all-clear.');
  });

  it('a failed collector is an issue of the agent itself and is named in the report', async () => {
    db.current = fakeSupabase(failedRun(), { groundswell_headway_actions: ['*'] });
    db.current.tables.groundswell_headway_actions = [];
    readiness.readinessChecks.mockRejectedValue(new Error('Composio timed out'));
    const report = await runAgentPass(fake(), { now: NOW, deadline: Infinity, collectors: collectorsOf('runs', 'readiness'), send: sender, base: 'https://example.test', to: 'o@example.test', advisor: 'rule' });
    expect(report.fold.unread).toEqual(['readiness']);
    expect(sent[0].text).toContain('NOT READ THIS PASS: readiness');
    expect((await readIssues(fake())).find((i) => i.fingerprint === 'agent:collector_failed:readiness')).toMatchObject({ title: 'The agent could not read its "readiness" source' });
  });

  it('verifies earlier resolutions and records the lesson', async () => {
    const client = fake();
    await runAgentPass(client, { now: NOW, deadline: Infinity, collectors: collectorsOf('runs'), send: sender, base: 'https://example.test', to: 'o@example.test', advisor: 'rule' });
    const issue = (await readIssues(client)).find((i) => i.kind === 'run_failed')!;
    const applied = await decide(client, issue, 'approve', 'staff:josh', NOW);
    expect(applied).toMatchObject({ ok: true, wakeWorker: true });
    expect((await readIssues(client)).find((i) => i.id === issue.id)).toMatchObject({ status: 'resolved', outcome: { ok: true, verified: null } });
    await client.from('marketing_audits').update({ status: 'done' }).eq('id', AUDIT);
    const verified = await verifyResolutions(client, new Date(NOW.getTime() + 3_600_000));
    expect(verified.worked).toEqual([issue.fingerprint]);
    expect(summarizeLessons(await readLessons(client))).toEqual([expect.objectContaining({ resolver: 'requeue_step', worked: 1, failed: 0 })]);
  });

  it('an advised resolution’s outcome is written back onto the consultation it came from', async () => {
    const client = fake();
    const consult = vi.fn().mockResolvedValue({ model: 'claude-opus-5-5', text: '', parsed: { proposals: [] }, usage: { input_tokens: 1, output_tokens: 1, cache_read_input_tokens: null }, latency_ms: 10, stop_reason: 'end_turn', error: null });
    consult.mockImplementation(async (_system: string, question: string) => {
      const ids = (JSON.parse(question).issues as { id: string; kind: string }[]);
      const proposals = ids.filter((i) => i.kind === 'run_failed').map((i) => ({ id: i.id, resolver: 'requeue_step', summary: 'S', cause: 'C', rationale: 'R', confidence: 'high' }));
      return { model: 'claude-opus-5-5', text: JSON.stringify({ proposals }), parsed: { proposals }, usage: { input_tokens: 1, output_tokens: 1, cache_read_input_tokens: null }, latency_ms: 10, stop_reason: 'end_turn', error: null };
    });
    await runAgentPass(client, { now: NOW, deadline: Infinity, collectors: collectorsOf('runs'), send: sender, base: 'https://example.test', to: 'o@example.test', consult });
    const issue = (await readIssues(client)).find((i) => i.kind === 'run_failed')!;
    expect(issue.proposal).toMatchObject({ by: 'claude', resolver: 'requeue_step' });
    expect(sent[0].text).toContain('advised by Claude');
    await decide(client, issue, 'approve', 'staff:josh', NOW);
    await client.from('marketing_audits').update({ status: 'failed' }).eq('id', AUDIT);
    await verifyResolutions(client, new Date(NOW.getTime() + 3_600_000));
    const [log] = await readConsultations(client);
    expect(log.outcomes[issue.id]).toMatchObject({ resolver: 'requeue_step', result: 'failed' });
  });

  it('a resolution that cannot be applied goes back to open with a failed lesson', async () => {
    const client = fake();
    await runAgentPass(client, { now: NOW, deadline: Infinity, collectors: collectorsOf('runs'), send: sender, base: 'https://example.test', to: 'o@example.test', advisor: 'rule' });
    const issue = (await readIssues(client)).find((i) => i.kind === 'run_failed')!;
    await client.from('marketing_audits').update({ status: 'running' }).eq('id', AUDIT);
    const result = await decide(client, issue, 'approve', 'staff:josh', NOW);
    expect(result.ok).toBe(false);
    expect(result.note).toBe('The run is running now, not failed; nothing to re-queue.');
    expect((await readIssues(client)).find((i) => i.id === issue.id)).toMatchObject({ status: 'open', proposal: null });
    expect((await readLessons(client))[0]).toMatchObject({ resolver: 'requeue_step', result: 'failed' });
  });
});

describe('research', () => {
  const learning = (over: Record<string, unknown> = {}) => ({ title: 'Instagram now ranks original content above reposts', summary: 'Reposted reels get less reach than originals.', why_it_matters: 'Clients who repost will lose reach.', action: 'Post originals.', url: 'https://example.test/blog/instagram-originals?utm_source=x', source: 'example.test', published: '2026-10-25', confidence: 'high', ...over });
  const answered = (learnings: unknown[], over: Partial<Consultation> = {}): Consultation => ({ model: 'claude-opus-5-5', text: `Here is what I found.\n\n\`\`\`json\n${JSON.stringify({ learnings })}\n\`\`\``, parsed: { learnings }, usage: { input_tokens: 5000, output_tokens: 900, cache_read_input_tokens: 2000, web_searches: 6 }, latency_ms: 30_000, stop_reason: 'end_turn', error: null, ...over });

  it('reads the JSON out of an answer that narrates its searching first', () => {
    expect(parseJsonObject('I searched.\n```json\n{"learnings": []}\n```')).toEqual({ learnings: [] });
    expect(parseJsonObject('Some words {"learnings": [{"title": "x"}]} more words')).toEqual({ learnings: [{ title: 'x' }] });
    expect(parseJsonObject('no json here')).toBeNull();
  });

  it('keeps a learning only with a title, a summary and a real link, and never one already known', () => {
    expect(normalizeUrl('https://Example.test/a/?utm_source=x&id=2#top')).toBe('https://example.test/a/?id=2');
    expect(normalizeUrl('ftp://example.test')).toBeNull();
    expect(normalizeUrl('not a url')).toBeNull();
    const known = [{ url: 'https://example.test/blog/instagram-originals', title: 'Instagram now ranks original content above reposts' }];
    const { kept, dropped } = checkLearnings({ learnings: [learning(), learning({ title: 'TikTok adds a search ads beta', url: 'https://example.test/tiktok-search-ads', published: '2026-10-26', confidence: 'certain' }), learning({ title: 'No link', url: '' }), learning({ title: '', url: 'https://example.test/x' }), learning({ title: 'Same link, new title', url: 'https://example.test/tiktok-search-ads' })] }, 'social-media-marketing', known);
    expect(kept).toHaveLength(1);
    expect(kept[0]).toMatchObject({ topic: 'social-media-marketing', title: 'TikTok adds a search ads beta', url: 'https://example.test/tiktok-search-ads', published_at: '2026-10-26', confidence: 'low', source: 'example.test' });
    expect(dropped).toEqual(['Instagram now ranks original content above reposts: already known.', 'No link: no usable source link.', '(no title): no title or summary.', 'Same link, new title: already known.']);
  });

  it('holds a learning to the date window and drops one without a date', () => {
    const since = '2026-10-20';
    const { kept, dropped } = checkLearnings({ learnings: [
      learning({ title: 'A paper from March', url: 'https://arxiv.org/abs/2603.16138', published: '2026-03-17' }),
      learning({ title: 'A ban from the 8th', url: 'https://example.test/news/meta-ban', published: '2026-10-08' }),
      learning({ title: 'A vendor homepage', url: 'https://www.indivisionai.com', published: null }),
      learning({ title: 'A dated article inside the window', url: 'https://example.test/news/super-burst', published: '2026-10-21' }),
      learning({ title: 'Two days of slack', url: 'https://example.test/news/slack', published: '2026-10-18' }),
      learning({ title: 'An undated event page', url: 'https://example.test/events/c3', published: null }),
      learning({ title: 'A date in words', url: 'https://example.test/news/words', published: 'last week' }),
    ] }, 'social-media-marketing', [], { since });
    expect(kept.map((k) => k.title)).toEqual(['A dated article inside the window', 'Two days of slack']);
    expect(dropped).toEqual(['A paper from March: published 2026-03-17, before 2026-10-20.', 'A ban from the 8th: published 2026-10-08, before 2026-10-20.', 'A vendor homepage: no publication date.', 'An undated event page: no publication date.', 'A date in words: no publication date.']);
    // Without a window, dates are not judged against anything, but one is still required.
    expect(checkLearnings({ learnings: [learning({ title: 'A paper from March', url: 'https://arxiv.org/abs/2603.16138', published: '2026-03-17' })] }, 't', []).kept).toHaveLength(1);
    expect(checkLearnings({ learnings: [learning({ title: 'Undated', url: 'https://example.test/blog/undated', published: null })] }, 't', []).dropped).toEqual(['Undated: no publication date.']);
  });

  it('the topics come from the environment, or the six defaults', () => {
    expect(topicsFromEnv('').map((t) => t.key)).toEqual(['ai-agent-marketing', 'social-media-marketing', 'marketing', 'seo', 'metadata', 'social-engineering']);
    // The division's field, never security testing (the name is a brand).
    const division = DEFAULT_TOPICS.find((t) => t.key === 'social-engineering')!;
    expect(division.brief).toMatch(/brand development, website design/);
    expect(division.brief).toContain('not security testing, so do not research phishing or security');
    expect(topicsFromEnv('Local SEO = what changed in Google Business Profile; email=newsletter tools').map((t) => [t.key, t.label])).toEqual([['local-seo', 'Local seo'], ['email', 'Email']]);
    expect(DEFAULT_TOPICS.every((t) => t.brief.length > 100)).toBe(true);
  });

  it('asks Claude per topic with what it already knows, stores only what is new, and logs each ask as research', async () => {
    const consult = vi.fn().mockImplementation(async (_system: string, question: string) => {
      const q = JSON.parse(question);
      return q.topic === 'Social media marketing' ? answered([learning(), learning({ title: 'A second finding', url: 'https://example.test/second' })]) : answered([]);
    });
    const two = { topics: DEFAULT_TOPICS.slice(0, 2), concurrency: 1 };
    const first = await researchTopics(fake(), { now: NOW, deadline: Infinity, consult, ...two });
    expect(consult).toHaveBeenCalledTimes(2);
    expect(consult.mock.calls[0][2]).toEqual({ webSearch: { maxUses: 8 } });
    const asked = JSON.parse(consult.mock.calls[1][1]);
    expect(asked).toMatchObject({ topic: 'Social media marketing', today: '2026-10-27', since: '2026-10-20', at_most: 5, already_known: [] });
    expect(asked.look_for).toContain('Instagram');
    expect(first.learned.map((l) => l.title)).toEqual(['Instagram now ranks original content above reposts', 'A second finding']);
    expect(first.learned[0].url).toBe('https://example.test/blog/instagram-originals');
    const logs = await readConsultations(fake());
    expect(logs).toHaveLength(2);
    expect(logs.every((c) => c.purpose === 'research' && c.advisor === 'claude')).toBe(true);
    expect(logs.find((c) => c.question.topic === 'social-media-marketing')).toMatchObject({ usage: { web_searches: 6 }, kept: { 'learning-1': { kept: true }, 'learning-2': { kept: true } } });

    // The next pass is told what is known, and the same finding is not kept twice.
    const second = await researchTopics(fake(), { now: new Date(NOW.getTime() + 4 * 3_600_000), deadline: Infinity, consult, ...two });
    const askedAgain = JSON.parse(consult.mock.calls[3][1]);
    expect(askedAgain.already_known.map((k: { title: string }) => k.title)).toEqual(['Instagram now ranks original content above reposts', 'A second finding']);
    expect(second.learned).toEqual([]);
    expect(second.dropped['social-media-marketing']).toEqual(['Instagram now ranks original content above reposts: already known.', 'A second finding: already known.']);
    expect(await readLearnings(fake())).toHaveLength(2);
  });

  it('researches every default topic, three at a time, least recently researched first; one topic’s failure skips only that topic', async () => {
    let inFlight = 0;
    let most = 0;
    const order: string[] = [];
    const consult = vi.fn().mockImplementation(async (_system: string, question: string) => {
      const topic = JSON.parse(question).topic as string;
      order.push(topic);
      inFlight += 1;
      most = Math.max(most, inFlight);
      await new Promise((r) => setTimeout(r, 5));
      inFlight -= 1;
      return answered([]);
    });
    const first = await researchTopics(fake(), { now: NOW, deadline: Infinity, consult });
    expect(consult).toHaveBeenCalledTimes(6);
    expect(most).toBe(3);
    expect(order.slice(0, 3)).toEqual(['AI agent marketing', 'Social media marketing', 'Marketing and advertising']);
    expect(first.skipped).toEqual({});

    // Researched before: the oldest first, the never-researched ahead of all.
    const asked = (topic: string, at: string) => ({ purpose: 'research' as const, question: { topic }, created_at: at });
    expect(researchOrder(DEFAULT_TOPICS, [asked('ai-agent-marketing', '2026-10-27T08:00:00Z'), asked('seo', '2026-10-27T04:00:00Z'), asked('metadata', '2026-10-27T08:00:00Z'), asked('marketing', '2026-10-27T04:00:00Z'), asked('social-media-marketing', '2026-10-26T04:00:00Z'), { purpose: 'proposals' as const, question: { topic: 'social-engineering' }, created_at: '2026-10-27T09:00:00Z' }]).map((t) => t.key)).toEqual(['social-engineering', 'social-media-marketing', 'marketing', 'seo', 'ai-agent-marketing', 'metadata']);

    const flaky = vi.fn().mockImplementation(async (_system: string, question: string) => {
      if (JSON.parse(question).topic === 'SEO and AI search') throw new Error('socket hang up');
      return answered([]);
    });
    const report = await researchTopics(fake(), { now: NOW, deadline: Infinity, consult: flaky });
    expect(flaky).toHaveBeenCalledTimes(6);
    expect(report.skipped).toEqual({ seo: 'socket hang up' });
  });

  it('without Claude the research is skipped and says so; a failed ask is logged and skipped too', async () => {
    const skipped = await researchTopics(fake(), { now: NOW, deadline: Infinity });
    expect(skipped.skipped).toEqual(Object.fromEntries(DEFAULT_TOPICS.map((t) => [t.key, 'Neither ANTHROPIC_API_KEY nor OPENAI_API_KEY is set, so nothing was researched.'])));
    const consult = vi.fn().mockResolvedValue(answered([], { parsed: null, text: '', error: 'Claude declined the question (cyber).' }));
    const failed = await researchTopics(fake(), { now: NOW, deadline: Infinity, consult, topics: [DEFAULT_TOPICS[0]] });
    expect(failed.skipped).toEqual({ 'ai-agent-marketing': 'Claude declined the question (cyber).' });
    expect((await readConsultations(fake()))[0]).toMatchObject({ purpose: 'research', error: 'Claude declined the question (cyber).' });
  });

  it('without Claude, OpenAI’s web search does the research on the key the site already has, under the same rules and log', async () => {
    const search = vi.fn().mockResolvedValue({ model: 'gpt-4o', text: 'I looked around.\n```json\n' + JSON.stringify({ learnings: [learning({ title: 'LinkedIn opens video ads to small advertisers', url: 'https://example.test/linkedin-video' }), learning({ title: 'No link here', url: '' })] }) + '\n```', usage: { input_tokens: 4000, output_tokens: 700, web_searches: 5 } });
    const report = await researchTopics(fake(), { now: NOW, deadline: Infinity, search, topics: [DEFAULT_TOPICS[1]] });
    expect(search).toHaveBeenCalledTimes(1);
    expect(search.mock.calls[0][2]).toEqual({ maxUses: 8 });
    expect(JSON.parse(search.mock.calls[0][1]).topic).toBe('Social media marketing');
    expect(report.learned.map((l) => l.title)).toEqual(['LinkedIn opens video ads to small advertisers']);
    expect(report.dropped['social-media-marketing']).toEqual(['No link here: no usable source link.']);
    expect((await readConsultations(fake()))[0]).toMatchObject({ advisor: 'openai', purpose: 'research', model: 'gpt-4o', usage: { web_searches: 5 }, error: null });
    const failing = vi.fn().mockRejectedValue(new Error('OpenAI failed (429): rate limit'));
    const failed = await researchTopics(fake(), { now: NOW, deadline: Infinity, search: failing, topics: [DEFAULT_TOPICS[0]] });
    expect(failed.skipped).toEqual({ 'ai-agent-marketing': 'OpenAI failed (429): rate limit' });
  });

  it('saves a verdict for every learning the answer held, in its order, and the pass log carries what was dropped', async () => {
    db.current = fakeSupabase({});
    const consult = vi.fn().mockImplementation(async (_system: string, question: string) =>
      JSON.parse(question).topic === 'Social media marketing'
        ? answered([
            learning({ title: 'Facebook gives users control of their feed', url: 'https://techcrunch.com/2026/10/25/facebook-feed-controls' }),
            learning({ title: 'No link here', url: '' }),
            learning({ title: 'Google launches a small-business hub in Gemini', url: 'https://join.dualincomenetwork.com/new-ai-tools-october-2026' }),
            learning({ title: 'An old story', url: 'https://www.axios.com/2026/09/01/old-story', published: '2026-09-01' }),
          ])
        : answered([])
    );
    const report = await runAgentPass(fake(), { now: NOW, deadline: Infinity, collectors: [], send: sender, base: 'https://example.test', to: 'o@example.test', advisor: 'rule', research: { consult } });
    const dropped = ['No link here: no usable source link.', 'An old story: published 2026-09-01, before 2026-10-20.'];
    expect(report.research_dropped['social-media-marketing']).toEqual(dropped);
    // Every other topic answered with nothing, so dropped nothing.
    expect(Object.values(report.research_dropped).flat()).toEqual(dropped);
    const log = (await readConsultations(fake())).find((c) => c.question.topic === 'social-media-marketing')!;
    expect(log.kept).toEqual({
      'learning-1': { kept: true, resolver: null, reason: null },
      'learning-2': { kept: false, resolver: null, reason: dropped[0] },
      'learning-3': { kept: true, resolver: null, reason: 'Google launches a small-business hub in Gemini: kept as an unconfirmed source (join.dualincomenetwork.com), at low confidence.' },
      'learning-4': { kept: false, resolver: null, reason: dropped[1] },
    });
    // The keys line up with the answer the row keeps.
    expect((log.answer!.learnings as { title: string }[]).map((l) => l.title)).toEqual(['Facebook gives users control of their feed', 'No link here', 'Google launches a small-business hub in Gemini', 'An old story']);
    expect((await readLearnings(fake())).map((l) => [l.title, l.confidence])).toEqual([['Facebook gives users control of their feed', 'high'], ['Google launches a small-business hub in Gemini', 'low']]);
  });

  it('keeps an unconfirmed source at low confidence, the advisor’s word for the rest, and drops what is over five', () => {
    const six = ['a', 'b', 'c', 'd', 'e', 'f'].map((x) => learning({ title: `Finding ${x}`, url: `https://www.theverge.com/2026/10/25/finding-${x}` }));
    const { kept, verdicts } = checkLearnings({ learnings: [learning({ title: 'From a repost', url: 'https://www.investing.com/news/meta-bans-tiktok' }), ...six] }, 't', []);
    expect(kept.map((k) => [k.title, k.confidence])).toEqual([['From a repost', 'low'], ['Finding a', 'high'], ['Finding b', 'high'], ['Finding c', 'high'], ['Finding d', 'high']]);
    expect(verdicts.map((v) => v.reason)).toEqual(['From a repost: kept as an unconfirmed source (investing.com), at low confidence.', null, null, null, null, 'Finding e: more than 5 in one answer.', 'Finding f: more than 5 in one answer.']);
  });

  it('an answer without a learnings list is logged as an error, not as nothing new', async () => {
    const consult = vi.fn().mockResolvedValue(answered([], { parsed: { results: [{ title: 'x' }] } }));
    const report = await researchTopics(fake(), { now: NOW, deadline: Infinity, consult, topics: [DEFAULT_TOPICS[0]] });
    expect(report.skipped).toEqual({ 'ai-agent-marketing': 'The answer had no "learnings" list.' });
    expect((await readConsultations(fake()))[0]).toMatchObject({ purpose: 'research', error: 'The answer had no "learnings" list.', kept: {} });
  });

  it('reads who published a page from its link: the company’s own site, a known publication, or anyone else', () => {
    const kind = (url: string, title = 'Google brings Gemini to small businesses') => sourceKind({ url, title });
    // The company's own pages, when the learning is about that company.
    expect(kind('https://blog.google/products/ads-commerce/gemini-business/')).toBe('company');
    expect(kind('https://www.facebook.com/business/news/advantage-plus-updates', 'Meta updates Advantage+ campaigns')).toBe('company');
    expect(kind('https://www.hubspot.com/new', 'HubSpot Introduces Agent Hub and Agent Builder')).toBe('company');
    // Not another subject on its blog, and never what anyone posts on the platform.
    expect(kind('https://blog.hubspot.com/marketing/instagram-algorithm', 'How the Instagram algorithm works')).toBe('unconfirmed');
    expect(kind('https://www.youtube.com/watch?v=abc', 'YouTube Shorts gets a new ad format')).toBe('unconfirmed');
    expect(kind('https://www.linkedin.com/posts/someone_video-ads', 'LinkedIn opens video ads to everyone')).toBe('unconfirmed');
    expect(kind('https://www.facebook.com/businessinsider/posts/1', 'Meta news from a Page')).toBe('unconfirmed');
    expect(kind('https://community.openai.com/t/gpt-6', 'OpenAI ships GPT-6')).toBe('unconfirmed');
    // Known publications, outside their paid pages; a lookalike host is not one.
    expect(kind('https://techcrunch.com/2026/10/13/facebook-is-giving-users-more-control-over-their-algorithm')).toBe('publication');
    expect(kind('https://www.axios.com/2026/10/23/meta-ai-data-platform-sundial')).toBe('publication');
    expect(kind('https://arxiv.org/abs/2603.16138')).toBe('publication');
    expect(kind('https://www.adweek.com/sponsored/brand-story/')).toBe('unconfirmed');
    expect(kind('https://techcrunch.com.example.io/story')).toBe('unconfirmed');
    // Pages the live passes kept from anyone else.
    expect(kind('https://join.dualincomenetwork.com/new-ai-tools-october-2026', 'Google Launches Small-Business Hub in Gemini')).toBe('unconfirmed');
    expect(kind('https://www.investing.com/news/stock-market-news/meta-bans-tiktok', 'Meta Bans TikTok Ads on Facebook and Instagram')).toBe('unconfirmed');
    expect(kind('not a link')).toBe('unconfirmed');
    // A stored row as the report and the screen show it: an unconfirmed one at low, naming its host.
    expect(withSource({ url: 'https://join.dualincomenetwork.com/x', title: 'Google Launches Small-Business Hub in Gemini', summary: '', confidence: 'high' as const })).toMatchObject({ source_kind: 'unconfirmed', source_note: 'unconfirmed source (join.dualincomenetwork.com)', confidence: 'low' });
    expect(withSource({ url: 'https://www.axios.com/x', title: 't', summary: '', confidence: 'high' as const })).toMatchObject({ source_kind: 'publication', source_note: 'a known publication', confidence: 'high' });
  });

  it('the email names who published each learning’s page', () => {
    const row = (over: Partial<LearningRow>): LearningRow => ({ id: 'l1', topic: 'social-media-marketing', title: 'Facebook gives users control of their feed', summary: 'A feed control.', why_it_matters: null, action: null, url: 'https://techcrunch.com/2026/10/25/facebook-feed-controls', source: 'TechCrunch', published_at: '2026-10-25', confidence: 'high', status: 'new', consultation_id: null, found_at: NOW.toISOString(), ...over });
    const report = buildReport({ now: NOW, base: 'https://example.test', approvals: [], developer: [], resolved: [], watching: [], lessons: [], unread: [], learned: [row({}), row({ id: 'l2', title: 'Meta bans TikTok ads', url: 'https://www.investing.com/news/meta-bans-tiktok', source: 'Reuters' })] });
    expect(report.html).toContain('TechCrunch</a> · a known publication · confidence high');
    expect(report.html).toContain('Reuters</a> · unconfirmed source (investing.com) · confidence low');
    expect(report.html).toContain('marked unconfirmed, at low confidence');
    expect(report.text).toContain('Source: https://www.investing.com/news/meta-bans-tiktok · unconfirmed source (investing.com) · confidence low');
  });

  // Titles the live passes stored by 2026-10-30: the repeats they kept, and different stories that share words.
  it('tells one story told twice from two different stories', () => {
    const same = (a: string, b: string) => sameStory(titleWords(a), titleWords(b));
    expect([...titleWords("Meta's Election Ad Freeze Restricts New Political Ads")]).toEqual(['meta', 'election', 'ad', 'freeze', 'restrict', 'political']);
    expect(same("Meta Introduces 'Ads Super Burst' for High-Impact Advertising", "Meta Announces 'Ads Super Burst' for High-Impact Advertising")).toBe(true);
    expect(same('Sprinklr Launches Marketing AI Agents Beta to Help Enterprise Marketers Move from Insight to Action', 'Sprinklr Launches Marketing AI Agents Beta')).toBe(true);
    expect(same('Google Enhances AI Overviews with Prominent Source Links', 'Google Adds More Links to AI Mode and AI Overviews')).toBe(true);
    expect(same('Google Launches Small-Business Hub in Gemini', 'Google Introduces New Gemini Tools for Small Business Owners')).toBe(true);
    expect(same('B12 AI Website Builder Enhances Small Business Online Presence', 'B12 AI Website Builder Enhances Small Business Web Presence')).toBe(true);
    expect(same('Removal of Q&A Section in Google Business Profiles', 'Google Business Profile Enhances Review Policies')).toBe(false);
    expect(same('Sprinklr Launches Marketing AI Agents Beta', 'AI Agents in Marketing 2026: What an AI Agent Is and How It Works')).toBe(false);
    expect(same('Indivision AI Offers Autonomous AI Agents for Performance Marketing', 'Sprinklr Launches Marketing AI Agents Beta')).toBe(false);
    // Too few words to judge: never the same story.
    expect(same('Finding a', 'Finding b')).toBe(false);
  });

  it('drops a story already held, keeps the first page that confirms an unconfirmed one, and remembers a dropped page', () => {
    const gemini = { title: 'Google Launches Small-Business Hub in Gemini', url: 'https://join.dualincomenetwork.com/new-ai-tools-october-2026' };
    const burst = { title: "Meta Introduces 'Ads Super Burst' for High-Impact Advertising", url: 'https://www.honestfred.com/social-marketing/meta-ads-super-burst' };
    const { kept, verdicts } = checkLearnings({ learnings: [
      learning({ title: 'Google Introduces New Gemini Tools for Small Business Owners', url: 'https://blog.google/products/gemini-app/new-tools-small-business-owners', summary: 'Google added business tools to the Gemini app.' }),
      learning({ title: 'Google Rolls Out New Gemini Tools for Small Business Owners', url: 'https://www.techradar.com/pro/gemini-small-business-tools' }),
      learning({ title: "Meta Announces 'Ads Super Burst' for High-Impact Advertising", url: 'https://www.1clickreport.com/blog/meta-ads-three-new-updates-october-2026' }),
      learning({ title: 'Meta Introduces Ads Super Burst and First Impression Ads', url: 'https://www.1clickreport.com/blog/meta-ads-three-new-updates-october-2026' }),
    ] }, 'social-engineering', [gemini, burst]);
    expect(kept.map((k) => [k.title, k.confidence])).toEqual([['Google Introduces New Gemini Tools for Small Business Owners', 'high']]);
    expect(kept[0].summary).toBe('Confirms "Google Launches Small-Business Hub in Gemini", reported earlier by an unconfirmed source. Google added business tools to the Gemini app.');
    expect(verdicts.map((v) => v.reason)).toEqual([
      'Google Introduces New Gemini Tools for Small Business Owners: kept as confirming "Google Launches Small-Business Hub in Gemini", which came from an unconfirmed source.',
      // Once confirmed, the story is held from a source the agent can vouch for: another page is a repeat.
      'Google Rolls Out New Gemini Tools for Small Business Owners: same story as "Google Launches Small-Business Hub in Gemini".',
      `Meta Announces 'Ads Super Burst' for High-Impact Advertising: same story as "Meta Introduces 'Ads Super Burst' for High-Impact Advertising".`,
      // The same page under another title is known by its link now.
      'Meta Introduces Ads Super Burst and First Impression Ads: already known.',
    ]);
  });

  it('checks every topic against what any topic holds and what the others keep in the same pass', async () => {
    db.current = fakeSupabase({ groundswell_agent_learnings: [{ id: 'held-1', topic: 'ai-agent-marketing', title: 'Meta Acquires AI Data Platform Sundial', summary: 'Meta bought Sundial.', why_it_matters: null, action: null, url: 'https://www.axios.com/2026/10/23/meta-ai-data-platform-sundial', source: 'Axios', published_at: '2026-10-23', confidence: 'high', status: 'new', consultation_id: null, found_at: '2026-10-26T08:00:00Z' }] });
    const linksStudy = learning({ title: 'Google Adds More Links to AI Overviews', url: 'https://searchengineland.com/google-ai-overviews-more-links-1' });
    const consult = vi.fn().mockImplementation(async (_system: string, question: string) => {
      const topic = JSON.parse(question).topic as string;
      if (topic === 'Social media marketing') return answered([learning({ title: 'Meta buys Sundial, an AI data platform', url: 'https://www.axios.com/2026/10/23/meta-ai-data-platform-sundial' })]);
      if (topic === 'Marketing and advertising' || topic === 'SEO and AI search') return answered([linksStudy]);
      return answered([]);
    });
    const report = await researchTopics(fake(), { now: NOW, deadline: Infinity, consult });
    expect(consult).toHaveBeenCalledTimes(6);
    const stored = await readLearnings(fake());
    expect(stored.filter((l) => l.url === linksStudy.url)).toHaveLength(1);
    expect(stored.filter((l) => l.url.includes('sundial'))).toHaveLength(1);
    expect(report.learned.map((l) => l.title)).toEqual(['Google Adds More Links to AI Overviews']);
    expect(Object.values(report.dropped).flat().sort()).toEqual(['Google Adds More Links to AI Overviews: already known.', 'Meta buys Sundial, an AI data platform: already known.']);
  });

  it('a pass reports the new learnings, with their links, and sends because of them', async () => {
    db.current = fakeSupabase({});
    const consult = vi.fn().mockImplementation(async (_system: string, question: string) => (JSON.parse(question).topic === 'AI agent marketing' ? answered([learning({ title: 'Meta opens agentic campaign setup to small advertisers', url: 'https://example.test/meta-agentic', source: 'example.test' })]) : answered([])));
    const report = await runAgentPass(fake(), { now: NOW, deadline: Infinity, collectors: [], send: sender, base: 'https://example.test', to: 'o@example.test', advisor: 'rule', research: { consult } });
    expect(report.sent).toBe(true);
    expect(report.counts.learned).toBe(1);
    expect(sent[0].subject).toBe('GroundSwell agent: 1 new learning (2026-10-27 04:00 UTC)');
    expect(sent[0].html).toContain('What the agent learned (1)');
    expect(sent[0].html).toContain('Meta opens agentic campaign setup to small advertisers');
    expect(sent[0].html).toContain('href="https://example.test/meta-agentic"');
    expect(sent[0].text).toContain('WHAT THE AGENT LEARNED (1)');
    expect(sent[0].text).toContain('Source: https://example.test/meta-agentic');
    // Four hours on, nothing new anywhere: quiet.
    const quiet = await runAgentPass(fake(), { now: new Date(NOW.getTime() + 4 * 3_600_000), deadline: Infinity, collectors: [], send: sender, base: 'https://example.test', to: 'o@example.test', advisor: 'rule', research: { consult } });
    expect(quiet.sent).toBe(false);
    expect(sent).toHaveLength(1);
  });

  it('a pass without Claude names the research as not done, and the research can be switched off', async () => {
    db.current = fakeSupabase({});
    const report = await runAgentPass(fake(), { now: NOW, deadline: Infinity, collectors: [], send: sender, base: 'https://example.test', to: 'o@example.test', advisor: 'rule', force: true });
    expect(report.research_skipped['ai-agent-marketing']).toContain('OPENAI_API_KEY');
    expect(sent[0].text).toContain('RESEARCH NOT DONE: ai-agent-marketing: Neither ANTHROPIC_API_KEY nor OPENAI_API_KEY is set');
    const off = await runAgentPass(fake(), { now: NOW, deadline: Infinity, collectors: [], send: sender, base: 'https://example.test', to: 'o@example.test', advisor: 'rule', force: true, research: false });
    expect(off.research_skipped).toEqual({});
  });
});

describe('the report', () => {
  it('builds an all-clear when there is nothing, and never leaks a token into the developer section', () => {
    const report = buildReport({ now: NOW, base: 'https://example.test', approvals: [], developer: [], resolved: [], watching: [], lessons: [], unread: [] });
    expect(report.subject).toBe('GroundSwell agent: all clear (2026-10-27 04:00 UTC)');
    expect(report.text).toContain('All clear');
    expect(approvalUrl('https://example.test', 'abc', 'dismiss')).toBe('https://example.test/api/groundswell/agent?token=abc&decision=dismiss');
    const page = decisionPage({ title: 'Approve this resolution?', body: 'Press the button.', base: 'https://example.test', issue: null, action: { url: 'https://example.test/x', label: 'Approve and apply', decision: 'approve' } });
    expect(page).toContain('<form method="post" action="https://example.test/x">');
    expect(page).toContain('name="robots" content="noindex"');
  });
});

describe('the route', () => {
  it('lists each learning with who published its page, capping one stored before that check', async () => {
    db.current!.tables.groundswell_agent_learnings = [{ id: 'l1', topic: 'ai-agent-marketing', title: 'Google Launches Small-Business Hub in Gemini', summary: 'Google has introduced a business area in Gemini.', why_it_matters: null, action: null, url: 'https://join.dualincomenetwork.com/new-ai-tools-october-2026', source: 'Dual Income Network', published_at: '2026-10-23', confidence: 'high', status: 'new', consultation_id: null, found_at: '2026-10-28T00:00:02Z' }];
    const list = makeRes();
    await handler(staff(), asRes(list));
    expect(list.statusCode).toBe(200);
    expect((list.body as { learnings: unknown[] }).learnings).toEqual([expect.objectContaining({ title: 'Google Launches Small-Business Hub in Gemini', confidence: 'low', source_kind: 'unconfirmed', source_note: 'unconfirmed source (join.dualincomenetwork.com)' })]);
    // The table keeps what was stored.
    expect(db.current!.tables.groundswell_agent_learnings[0].confidence).toBe('high');
  });

  it('refuses without the admin key, lists for staff, and starts a pass after answering', async () => {
    const anon = makeRes();
    await handler({ method: 'GET', headers: {}, query: {} }, asRes(anon));
    expect(anon.statusCode).toBe(401);

    const list = makeRes();
    await handler(staff(), asRes(list));
    expect(list.statusCode).toBe(200);
    expect(list.body).toMatchObject({ issues: [], lessons: [], last_report: null, config: { email: 'josh@newwaveitfl.com' } });

    const run = makeRes();
    await handler(staff({ method: 'POST', body: { action: 'report' } }), asRes(run));
    expect(run.statusCode).toBe(202);
    expect(waitUntil).toHaveBeenCalledTimes(1);
  });

  it('takes an outside system’s observations, checked, under its own source', async () => {
    const res = makeRes();
    await handler(staff({ method: 'POST', body: { action: 'observe', observations: [{ source: 'Vercel Logs', kind: 'runtime error', title: 'TypeError in /api/send-contact-email', detail: 'x is undefined', severity: 'error', subject: { route: '/api/send-contact-email', count: 4 } }] } }), asRes(res));
    expect(res.statusCode).toBe(200);
    expect(res.body).toEqual({ opened: 1, seen: 0, reopened: 0 });
    const [row] = await readIssues(fake());
    expect(row).toMatchObject({ source: 'external:vercel-logs', kind: 'runtime-error', severity: 'error', subject: { route: '/api/send-contact-email', count: 4 } });
    expect(row.fingerprint).toBe('external:vercel-logs:runtime-error:typeerror-in-api-send-contact-email');
    expect(externalObservations({ observations: [{ source: 'x' }] }).error).toBe('Each observation needs a source, a kind and a title.');
    expect(externalObservations({ observations: [] }).error).toBe('Send 1 to 50 observations.');
    expect(applicableResolvers(row).map((r) => r.key)).toEqual(['acknowledge']);
  });

  it('from the email: the link shows a confirmation page, the button applies the change, and the link then dies', async () => {
    const client = fake();
    await runAgentPass(client, { now: NOW, deadline: Infinity, collectors: collectorsOf('runs'), send: sender, base: 'https://example.test', to: 'o@example.test', advisor: 'rule' });
    const token = /token=([A-Za-z0-9_-]+)&decision=approve/.exec(sent[0].text)![1];
    expect(await issueForToken(client, token, NOW)).not.toBeNull();

    const show = makeRes();
    await handler({ method: 'GET', headers: {}, query: { token, decision: 'approve' } }, asRes(show));
    expect(show.statusCode).toBe(200);
    expect(show.headers['Content-Type']).toBe('text/html; charset=utf-8');
    expect(show.body).toContain('Approve this resolution?');
    expect(show.body).toContain('What will change:');
    // The page alone changed nothing.
    expect(db.current!.tables.marketing_audits.find((a) => a.id === AUDIT)!.status).toBe('failed');

    const press = makeRes();
    await handler({ method: 'POST', headers: {}, query: { token, decision: 'approve' } }, asRes(press));
    expect(press.statusCode).toBe(200);
    expect(press.body).toContain('Applied');
    expect(db.current!.tables.marketing_audits.find((a) => a.id === AUDIT)!.status).toBe('running');
    expect(background.runWorkerInBackground).toHaveBeenCalledTimes(1);
    expect((await readIssues(client)).find((i) => i.kind === 'run_failed')).toMatchObject({ status: 'resolved', decided_by: 'email:josh@newwaveitfl.com' });

    const dead = makeRes();
    await handler({ method: 'GET', headers: {}, query: { token } }, asRes(dead));
    expect(dead.statusCode).toBe(404);
    expect(dead.body).toContain('This link has expired');

    const nonsense = makeRes();
    await handler({ method: 'GET', headers: {}, query: { token: 'short' } }, asRes(nonsense));
    expect(nonsense.statusCode).toBe(404);
  });

  it('staff approve and dismiss from the screen by id; an expired token is refused', async () => {
    const client = fake();
    await runAgentPass(client, { now: NOW, deadline: Infinity, collectors: collectorsOf('runs'), send: sender, base: 'https://example.test', to: 'o@example.test', advisor: 'rule' });
    const issue = (await readIssues(client)).find((i) => i.kind === 'run_failed')!;
    const token = /token=([A-Za-z0-9_-]+)&decision=approve/.exec(sent[0].text)![1];
    expect(await issueForToken(client, token, new Date(NOW.getTime() + 8 * 24 * 3_600_000))).toBeNull();

    const dismiss = makeRes();
    await handler(staff({ method: 'POST', body: { action: 'dismiss', id: issue.id } }), asRes(dismiss));
    expect(dismiss.statusCode).toBe(200);
    expect((dismiss.body as { issue: IssueRow }).issue).toMatchObject({ status: 'dismissed', decided_by: 'staff:josh@newwaveitfl.com' });

    const twice = makeRes();
    await handler(staff({ method: 'POST', body: { action: 'approve', id: issue.id } }), asRes(twice));
    expect(twice.statusCode).toBe(409);
    expect((twice.body as { note: string }).note).toBe('This issue is already dismissed now.');

    const reopen = makeRes();
    await handler(staff({ method: 'POST', body: { action: 'reopen', id: issue.id } }), asRes(reopen));
    expect(reopen.statusCode).toBe(200);
    expect((reopen.body as { issue: IssueRow }).issue.status).toBe('open');
  });

  it('answers 503 before the migration', async () => {
    db.current = fakeSupabase({}, { groundswell_agent_issues: ['*'] });
    const res = makeRes();
    await handler(staff(), asRes(res));
    expect(res.statusCode).toBe(503);
  });
});

describe('competitors nobody verified', () => {
  const CUSTOMER = '1a765bc6-883a-4209-a5d5-d0bcc4261f37';
  const unverified = () => {
    const rows = failedRun();
    rows.marketing_audits[1] = { ...rows.marketing_audits[1], business_name: 'APK9 Academy LLC', customer_id: CUSTOMER };
    rows.marketing_audit_steps.push({ audit_id: AUDIT_2, step: 'competitors', position: 1, status: 'done', attempts: 1, error: null, finished_at: hoursAgo(26), output: { competitors: [{ name: 'Mezes Greek Taverna: Greek Restaurant Pembroke Pines', website: 'https://www.mezestaverna.com' }, { name: 'Pembroke Pines', website: 'https://www.brioitalian.com' }], profile: null, business: null, picks: [], note: '6 competitors were entered, so none were added.' } } as (typeof rows.marketing_audit_steps)[number]);
    return { ...rows, groundswell_customers: [{ id: CUSTOMER, partner_id: null, business_name: 'APK9 Academy LLC', city: 'Pembroke Pines', website: 'https://linktr.ee/alphaprimek9', instagram: 'apk9academy', facebook: null, competitors: [], notes: null }] };
  };

  it('is reported for a delivered audit whose competitors were entered while no category was verified', async () => {
    db.current = fakeSupabase(unverified());
    const runs = await runsCollector.collect({ db: fake(), now: NOW, deadline: Infinity });
    const seen = runs.find((o) => o.kind === 'competitors_unverified')!;
    expect(seen).toMatchObject({ fingerprint: `runs:competitors_unverified:${AUDIT_2}`, severity: 'warning', subject: { audit_id: AUDIT_2, business: 'APK9 Academy LLC', customer_id: CUSTOMER } });
    expect(seen.title).toBe('APK9 Academy LLC: its competitors were never verified as the same kind of business');
    expect(seen.detail).toContain('Mezes Greek Taverna');
    expect(unverifiedCompetitors({ audit_id: AUDIT_2, finished_at: null, output: { competitors: [{ name: 'A', website: null }], profile: { category: 'Dog trainer', source: 'social' } } })).toBeNull();
    expect(unverifiedCompetitors({ audit_id: AUDIT_2, finished_at: null, output: { competitors: [], profile: null } })).toBeNull();
  });

  it('is resolved by a fresh audit queued with the competitor list cleared, which the engine then verifies', async () => {
    db.current = fakeSupabase(unverified());
    const issue = { id: 'i9', fingerprint: `runs:competitors_unverified:${AUDIT_2}`, source: 'runs', kind: 'competitors_unverified', severity: 'warning', title: 't', detail: 'd', subject: { audit_id: AUDIT_2, business: 'APK9 Academy LLC', phase: 'audit', customer_id: CUSTOMER }, evidence: {}, status: 'approved', first_seen: hoursAgo(1), last_seen: hoursAgo(1), occurrences: 1, recurrences: 0, proposal: null, proposed_at: null, approval_token_hash: null, approval_expires_at: null, decided_by: null, decided_at: null, resolved_at: null, outcome: null, reported_at: null, muted_until: null, created_at: hoursAgo(1), updated_at: hoursAgo(1) } as IssueRow;
    expect(applicableResolvers(issue).map((r) => r.key)).toEqual(['rerun_competitors']);
    const resolver = resolverByKey('rerun_competitors')!;
    expect(resolver.describe(issue).change).toContain('competitor list cleared');
    const result = await resolver.apply(fake(), issue);
    expect(result).toMatchObject({ ok: true, wakeWorker: true });
    const queued = db.current!.tables.marketing_audits.find((r) => r.status === 'queued');
    expect(queued).toMatchObject({ customer_id: CUSTOMER, competitors: [], phase: 'audit', website: 'https://linktr.ee/alphaprimek9' });
    expect(await resolver.verify(fake(), issue)).toBe('pending');
  });
});
