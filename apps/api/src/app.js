import http from 'node:http';
import { randomUUID } from 'node:crypto';

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const ALLOWED_VARIANTS = new Set(['starter', 'pro', 'complete', 'general']);
const ALLOWED_ROLES = new Set(['coach', 'consultant', 'other']);

export function normaliseWaitlistInput(body = {}) {
  const email = typeof body.email === 'string' ? body.email.trim().toLowerCase() : '';
  const name = typeof body.name === 'string' ? body.name.trim().slice(0, 120) : '';
  const role = typeof body.role === 'string' ? body.role.trim().toLowerCase() : 'other';
  const biggestTask = typeof body.biggestTask === 'string'
    ? body.biggestTask.trim().slice(0, 500)
    : '';
  const source = typeof body.source === 'string' && body.source.trim()
    ? body.source.trim().slice(0, 80)
    : 'landing';
  const variant = typeof body.variant === 'string' ? body.variant.trim().toLowerCase() : 'general';

  if (!EMAIL_RE.test(email) || email.length > 254) {
    return { ok: false, status: 400, error: 'Valid email required' };
  }
  if (body.consent !== true) {
    return { ok: false, status: 400, error: 'Consent required' };
  }
  if (!ALLOWED_VARIANTS.has(variant)) {
    return { ok: false, status: 400, error: 'Invalid variant' };
  }
  if (!ALLOWED_ROLES.has(role)) {
    return { ok: false, status: 400, error: 'Invalid role' };
  }
  // Honeypot: real users never fill this hidden field. Return a benign
  // validation error rather than storing or emailing bot submissions.
  if (typeof body.companyWebsite === 'string' && body.companyWebsite.trim()) {
    return { ok: false, status: 400, error: 'Invalid submission' };
  }
  return {
    ok: true,
    value: { email, name: name || null, role, biggestTask: biggestTask || null, source, variant }
  };
}

function parseOrigins(value) {
  if (!value) return ['*'];
  return value.split(',').map((item) => item.trim()).filter(Boolean);
}

export function createApp(options = {}) {
  const env = options.env || process.env;
  const allowedOrigins = parseOrigins(env.ALLOWED_ORIGIN);
  const maxBodyBytes = Number(env.MAX_BODY_BYTES || 16_384);
  const rateLimitMax = Number(env.RATE_LIMIT_MAX || 20);
  const rateLimitWindowMs = Number(env.RATE_LIMIT_WINDOW_MS || 60_000);
  const requireDatabase = env.REQUIRE_DATABASE === 'true' || env.NODE_ENV === 'production';
  const buckets = new Map();
  let poolPromise = null;

  async function getPool() {
    if (!env.DATABASE_URL) return null;
    if (!poolPromise) {
      poolPromise = import('pg').then(({ Pool }) => new Pool({
        connectionString: env.DATABASE_URL,
        max: Number(env.DATABASE_POOL_MAX || 5),
        connectionTimeoutMillis: Number(env.DATABASE_TIMEOUT_MS || 5_000)
      }));
    }
    return poolPromise;
  }

  async function defaultStoreLead(lead) {
    const pool = await getPool();
    if (!pool) return { stored: false, configured: false, isNew: false };
    const result = await pool.query(
      `insert into coachops_waitlist
         (email, name, role, biggest_task, source, variant, consent_at)
       values ($1, $2, $3, $4, $5, $6, now())
       on conflict (email) do update set
         name = coalesce(excluded.name, coachops_waitlist.name),
         role = excluded.role,
         biggest_task = coalesce(excluded.biggest_task, coachops_waitlist.biggest_task),
         source = excluded.source,
         variant = excluded.variant,
         updated_at = now()
       returning id, (xmax = 0) as is_new`,
      [lead.email, lead.name, lead.role, lead.biggestTask, lead.source, lead.variant]
    );
    await pool.query(
      `insert into coachops_events (event_name, email, source, variant, metadata)
       values ('waitlist_signup', $1, $2, $3, $4::jsonb)`,
      [lead.email, lead.source, lead.variant, JSON.stringify({ role: lead.role })]
    );
    return { stored: true, configured: true, isNew: Boolean(result.rows[0]?.is_new) };
  }

  async function defaultSendWelcome(email) {
    if (!env.RESEND_API_KEY || !env.RESEND_FROM) {
      return { sent: false, configured: false };
    }
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), Number(env.RESEND_TIMEOUT_MS || 5_000));
    try {
      const response = await fetch('https://api.resend.com/emails', {
        method: 'POST',
        signal: controller.signal,
        headers: {
          authorization: `Bearer ${env.RESEND_API_KEY}`,
          'content-type': 'application/json'
        },
        body: JSON.stringify({
          from: env.RESEND_FROM,
          to: [email],
          subject: 'You are on the CoachOps waitlist',
          text: [
            'Thanks for joining the CoachOps Automations waitlist.',
            '',
            'CoachOps is being built for 1:1 coaches and consultants who want client onboarding, session reminders, lead nurture and testimonial requests handled with simple automations.',
            '',
            'We will email you when the beta opens.'
          ].join('\n')
        })
      });
      return { sent: response.ok, configured: true, status: response.status };
    } finally {
      clearTimeout(timeout);
    }
  }

  const storeLead = options.storeLead || defaultStoreLead;
  const sendWelcome = options.sendWelcome || defaultSendWelcome;

  function corsOrigin(req) {
    const origin = req.headers.origin;
    if (allowedOrigins.includes('*')) return '*';
    if (origin && allowedOrigins.includes(origin)) return origin;
    return allowedOrigins[0] || 'null';
  }

  function send(req, res, status, body, requestId) {
    const payload = status === 204 ? '' : JSON.stringify(body);
    res.writeHead(status, {
      'content-type': 'application/json; charset=utf-8',
      'content-length': Buffer.byteLength(payload),
      'access-control-allow-origin': corsOrigin(req),
      'access-control-allow-methods': 'GET,POST,OPTIONS',
      'access-control-allow-headers': 'content-type',
      'cache-control': 'no-store',
      'x-content-type-options': 'nosniff',
      'x-request-id': requestId,
      vary: 'Origin'
    });
    res.end(payload);
  }

  async function readJson(req) {
    const chunks = [];
    let total = 0;
    for await (const chunk of req) {
      total += chunk.length;
      if (total > maxBodyBytes) {
        const error = new Error('Request body too large');
        error.status = 413;
        throw error;
      }
      chunks.push(chunk);
    }
    const raw = Buffer.concat(chunks).toString('utf8');
    if (!raw) return {};
    try {
      return JSON.parse(raw);
    } catch {
      const error = new Error('Invalid JSON');
      error.status = 400;
      throw error;
    }
  }

  function rateLimited(req) {
    const now = Date.now();
    const forwarded = String(req.headers['x-forwarded-for'] || '').split(',')[0].trim();
    const key = forwarded || req.socket.remoteAddress || 'unknown';
    const bucket = buckets.get(key);
    if (!bucket || now - bucket.startedAt >= rateLimitWindowMs) {
      buckets.set(key, { startedAt: now, count: 1 });
      return false;
    }
    bucket.count += 1;
    return bucket.count > rateLimitMax;
  }

  const server = http.createServer(async (req, res) => {
    const requestId = randomUUID();
    try {
      const url = new URL(req.url || '/', 'http://localhost');
      if (req.method === 'OPTIONS') return send(req, res, 204, {}, requestId);
      if (req.method === 'GET' && url.pathname === '/health') {
        return send(req, res, 200, { ok: true, service: 'coachops-api', version: '0.2.0' }, requestId);
      }
      if (req.method === 'GET' && url.pathname === '/ready') {
        const databaseConfigured = Boolean(env.DATABASE_URL) || Boolean(options.storeLead);
        const emailConfigured = Boolean(env.RESEND_API_KEY && env.RESEND_FROM) || Boolean(options.sendWelcome);
        return send(req, res, 200, {
          ok: !requireDatabase || databaseConfigured,
          databaseConfigured,
          emailConfigured,
          requireDatabase
        }, requestId);
      }
      if (url.pathname === '/waitlist' && req.method !== 'POST') {
        return send(req, res, 405, { ok: false, error: 'Method not allowed' }, requestId);
      }
      if (req.method === 'POST' && url.pathname === '/waitlist') {
        if (rateLimited(req)) {
          return send(req, res, 429, { ok: false, error: 'Too many requests' }, requestId);
        }
        const body = await readJson(req);
        const parsed = normaliseWaitlistInput(body);
        if (!parsed.ok) {
          return send(req, res, parsed.status, { ok: false, error: parsed.error }, requestId);
        }
        const stored = await storeLead(parsed.value);
        if (requireDatabase && !stored.stored) {
          return send(req, res, 503, { ok: false, error: 'Waitlist storage unavailable' }, requestId);
        }
        let email = { sent: false, configured: false, skipped: 'existing_signup' };
        if (stored.isNew || !stored.configured) {
          try {
            email = await sendWelcome(parsed.value.email);
          } catch {
            email = { sent: false, configured: true, error: 'email_send_failed' };
          }
        }
        return send(req, res, 202, {
          ok: true,
          stored: Boolean(stored.stored),
          duplicate: stored.configured ? !stored.isNew : false,
          emailSent: Boolean(email.sent)
        }, requestId);
      }
      return send(req, res, 404, { ok: false, error: 'Not found' }, requestId);
    } catch (error) {
      const status = Number(error.status || 500);
      return send(req, res, status, {
        ok: false,
        error: status >= 500 ? 'Internal error' : error.message
      }, requestId);
    }
  });

  server.headersTimeout = 10_000;
  server.requestTimeout = 15_000;
  return server;
}
