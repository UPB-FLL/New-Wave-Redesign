/**
 * A small in-memory stand-in for the supabase-js query builder, enough for the
 * Groundswell partner routes: select/insert/update/delete with eq, is, gt, in,
 * order, limit, single and maybeSingle. Rows are plain objects; ids are made up.
 * `missing` lists columns a table does not have yet (a migration not applied):
 * naming one in a select or a write fails the statement as Postgres does (42703);
 * `['*']` means the whole table is not there yet (42P01). `functions` stands in
 * for database functions (`rpc`): each takes the call's arguments and the
 * tables; one not listed answers as a function no migration has made (PGRST202).
 */
type Row = Record<string, unknown>;
type Fn = (args: Record<string, unknown>, tables: Record<string, Row[]>) => unknown;

export function fakeSupabase(seed: Record<string, Row[]> = {}, missing: Record<string, string[]> = {}, functions: Record<string, Fn> = {}) {
  const tables: Record<string, Row[]> = Object.fromEntries(Object.entries(seed).map(([k, v]) => [k, v.map((r) => ({ ...r }))]));
  let nextId = 1;
  const unique: Record<string, string[]> = { groundswell_partners: ['email'], groundswell_partner_sessions: ['token_hash'], groundswell_partner_tokens: ['token_hash'], support_ticket_alerts: ['ticket_id'] };

  const from = (table: string) => {
    tables[table] ??= [];
    const filters: ((r: Row) => boolean)[] = [];
    let op: 'select' | 'insert' | 'update' | 'delete' = 'select';
    let payload: Row | null = null;
    let columns: string | null = null;
    let limitTo: number | null = null;

    const project = (r: Row) => {
      if (!columns || columns === '*') return { ...r };
      return Object.fromEntries(columns.split(',').map((c) => c.trim()).map((c) => [c, r[c] ?? null]));
    };
    const matching = () => tables[table].filter((r) => filters.every((f) => f(r)));

    const run = (): { data: Row[] | null; error: { message: string; code?: string } | null } => {
      if ((missing[table] ?? []).includes('*')) return { data: null, error: { message: `relation "public.${table}" does not exist`, code: '42P01' } };
      const named = [...(columns && columns !== '*' ? columns.split(',').map((c) => c.trim()) : []), ...Object.keys(payload ?? {})];
      const absent = named.find((c) => (missing[table] ?? []).includes(c));
      if (absent) return { data: null, error: { message: `column ${table}.${absent} does not exist`, code: '42703' } };
      if (op === 'insert') {
        const row = { id: `id-${nextId++}`, created_at: new Date().toISOString(), ...payload } as Row;
        for (const col of unique[table] ?? []) {
          if (tables[table].some((r) => r[col] === row[col])) return { data: null, error: { message: 'duplicate key', code: '23505' } };
        }
        tables[table].push(row);
        return { data: [project(row)], error: null };
      }
      const rows = matching();
      if (op === 'update') rows.forEach((r) => Object.assign(r, payload));
      if (op === 'delete') tables[table] = tables[table].filter((r) => !rows.includes(r));
      const out = rows.map(project);
      return { data: limitTo === null ? out : out.slice(0, limitTo), error: null };
    };

    const chain = {
      select(cols?: string) {
        columns = cols ?? '*';
        return chain;
      },
      insert(row: Row) {
        op = 'insert';
        payload = row;
        return chain;
      },
      /** Insert, or update the row that matches the conflict columns. */
      upsert(row: Row, options?: { onConflict?: string }) {
        const keys = (options?.onConflict ?? 'id').split(',').map((k) => k.trim());
        const existing = tables[table].find((r) => keys.every((k) => r[k] === row[k]));
        if (existing) {
          op = 'update';
          payload = row;
          filters.push((r) => r === existing);
        } else {
          op = 'insert';
          payload = row;
        }
        return chain;
      },
      update(patch: Row) {
        op = 'update';
        payload = patch;
        return chain;
      },
      delete() {
        op = 'delete';
        return chain;
      },
      eq(col: string, v: unknown) {
        filters.push((r) => r[col] === v);
        return chain;
      },
      is(col: string, v: unknown) {
        filters.push((r) => (r[col] ?? null) === v);
        return chain;
      },
      gt(col: string, v: string) {
        filters.push((r) => String(r[col]) > v);
        return chain;
      },
      in(col: string, vs: unknown[]) {
        filters.push((r) => vs.includes(r[col]));
        return chain;
      },
      order() {
        return chain;
      },
      limit(n: number) {
        limitTo = n;
        return chain;
      },
      async single() {
        const { data, error } = run();
        return { data: data?.[0] ?? null, error: error ?? (data?.length ? null : { message: 'no rows' }) };
      },
      async maybeSingle() {
        const { data, error } = run();
        return { data: data?.[0] ?? null, error };
      },
      then(resolve: (v: unknown) => void, reject?: (e: unknown) => void) {
        try {
          resolve(run());
        } catch (e) {
          reject?.(e);
        }
      },
    };
    return chain;
  };

  /** A stand-in for Supabase Storage: objects by bucket and path, signed links that name the path. */
  const objects: Record<string, Map<string, Uint8Array>> = {};
  const storage = {
    from: (bucket: string) => ({
      async upload(path: string, bytes: Uint8Array) {
        if ((missing.storage ?? []).includes(bucket)) return { data: null, error: { message: 'Bucket not found' } };
        (objects[bucket] ??= new Map()).set(path, bytes);
        return { data: { path }, error: null };
      },
      async list(prefix: string) {
        if ((missing.storage ?? []).includes(bucket)) return { data: null, error: { message: 'Bucket not found' } };
        return { data: [...(objects[bucket]?.keys() ?? [])].filter((k) => k.startsWith(prefix)).map((name) => ({ name })), error: null };
      },
      async download(path: string) {
        const bytes = objects[bucket]?.get(path);
        if (!bytes) return { data: null, error: { message: 'Object not found' } };
        return { data: { arrayBuffer: async () => bytes.slice().buffer }, error: null };
      },
      async createSignedUrl(path: string, seconds: number) {
        if (!objects[bucket]?.has(path)) return { data: null, error: { message: 'Object not found' } };
        return { data: { signedUrl: `https://storage.example/sign/${bucket}/${path}?expires=${seconds}` }, error: null };
      },
    }),
  };

  const rpc = async (name: string, args: Record<string, unknown> = {}) => {
    const fn = functions[name];
    if (!fn) return { data: null, error: { message: `Could not find the function public.${name} in the schema cache`, code: 'PGRST202' } };
    try {
      return { data: fn(args, tables), error: null };
    } catch (e) {
      return { data: null, error: { message: e instanceof Error ? e.message : String(e) } };
    }
  };

  return { client: { from, rpc, storage }, tables, objects };
}
