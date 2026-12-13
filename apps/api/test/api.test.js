import test from 'node:test';
import assert from 'node:assert/strict';
import { createApp, normaliseWaitlistInput } from '../src/app.js';

async function withServer(options, run) {
  const server = createApp({ env: { ALLOWED_ORIGIN: 'https://example.com' }, ...options });
  await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve));
  const { port } = server.address();
  try {
    await run(`http://127.0.0.1:${port}`);
  } finally {
    await new Promise((resolve) => server.close(resolve));
  }
}

test('normalises a valid waitlist signup', () => {
  const result = normaliseWaitlistInput({
    email: '  Alex@Example.COM ',
    name: ' Alex ',
    role: 'Coach',
    variant: 'Pro',
    consent: true
  });
  assert.equal(result.ok, true);
  assert.equal(result.value.email, 'alex@example.com');
  assert.equal(result.value.variant, 'pro');
});

test('requires consent and rejects honeypot submissions', () => {
  assert.equal(normaliseWaitlistInput({ email: 'a@example.com' }).ok, false);
  assert.equal(normaliseWaitlistInput({
    email: 'a@example.com', consent: true, companyWebsite: 'spam'
  }).ok, false);
});

test('health and waitlist happy path', async () => {
  const stored = [];
  const emailed = [];
  await withServer({
    storeLead: async (lead) => { stored.push(lead); return { stored: true, configured: true, isNew: true }; },
    sendWelcome: async (email) => { emailed.push(email); return { sent: true, configured: true }; }
  }, async (base) => {
    const health = await fetch(`${base}/health`);
    assert.equal(health.status, 200);
    assert.equal((await health.json()).ok, true);

    const response = await fetch(`${base}/waitlist`, {
      method: 'POST',
      headers: { 'content-type': 'application/json', origin: 'https://example.com' },
      body: JSON.stringify({
        email: 'alex@example.com', role: 'consultant', variant: 'starter',
        biggestTask: 'Onboarding', consent: true
      })
    });
    assert.equal(response.status, 202);
    assert.equal(response.headers.get('access-control-allow-origin'), 'https://example.com');
    const body = await response.json();
    assert.deepEqual(body, { ok: true, stored: true, duplicate: false, emailSent: true });
  });
  assert.equal(stored.length, 1);
  assert.deepEqual(emailed, ['alex@example.com']);
});

test('duplicate signup does not resend welcome email', async () => {
  let emails = 0;
  await withServer({
    storeLead: async () => ({ stored: true, configured: true, isNew: false }),
    sendWelcome: async () => { emails += 1; return { sent: true, configured: true }; }
  }, async (base) => {
    const response = await fetch(`${base}/waitlist`, {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ email: 'alex@example.com', consent: true })
    });
    assert.equal((await response.json()).duplicate, true);
  });
  assert.equal(emails, 0);
});

test('invalid JSON, wrong method and unknown route are explicit', async () => {
  await withServer({}, async (base) => {
    const invalid = await fetch(`${base}/waitlist`, { method: 'POST', body: '{nope' });
    assert.equal(invalid.status, 400);
    const wrongMethod = await fetch(`${base}/waitlist`);
    assert.equal(wrongMethod.status, 405);
    const missing = await fetch(`${base}/missing`);
    assert.equal(missing.status, 404);
  });
});
