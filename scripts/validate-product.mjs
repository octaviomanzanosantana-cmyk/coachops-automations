import { readFile, readdir, stat } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const required = [
  'product/README.md',
  'product/guides/00-start-here.md',
  'product/guides/01-install-onboarding.md',
  'product/guides/02-install-session-reminders.md',
  'product/guides/03-install-nurture-testimonials.md',
  'product/guides/qa-dry-run-checklist.md',
  'product/guides/troubleshooting-faq.md',
  'product/copy/email-library.md',
  'product/copy/forms-and-policies.md',
  'product/notion/client-ops-hub-spec.md',
  'product/notion/hub-schema.json',
  'product/make/00-system-map.md',
  'product/make/01-onboarding.blueprint.json',
  'product/make/02-session-reminders.blueprint.json',
  'product/make/03-lead-nurture.blueprint.json',
  'product/make/04-testimonial-request.blueprint.json',
  'apps/web/index.html',
  'apps/api/src/app.js',
  'apps/api/test/api.test.js',
  'docs/montaje.md',
  'docs/despliegue-vercel-empresa.md',
  'docs/despliegue-siteground.md',
  'docs/cobro-y-entrega.md',
  'apps/web/vercel.json',
  'packages/db/migrations/003_orders_licenses_webhooks.sql'
];
const forbiddenClaims = [
  /guaranteed income/i,
  /six[- ]figure/i,
  /passive income on autopilot/i,
  /never miss a session again/i
];
const errors = [];

async function walk(dir) {
  const entries = await readdir(dir, { withFileTypes: true });
  const files = [];
  for (const entry of entries) {
    if (entry.name === '.git' || entry.name === 'node_modules') continue;
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) files.push(...await walk(full));
    else files.push(full);
  }
  return files;
}

for (const rel of required) {
  try {
    const info = await stat(path.join(root, rel));
    if (!info.isFile() || info.size === 0) errors.push(`${rel} is empty`);
  } catch {
    errors.push(`${rel} is missing`);
  }
}

const files = await walk(root);
for (const file of files) {
  const rel = path.relative(root, file);
  if (file.endsWith('.json')) {
    try {
      JSON.parse(await readFile(file, 'utf8'));
    } catch (error) {
      errors.push(`${rel} is invalid JSON: ${error.message}`);
    }
  }
  if (/\.(md|html|json|csv)$/.test(file)) {
    const text = await readFile(file, 'utf8');
    for (const pattern of forbiddenClaims) {
      if (pattern.test(text)) errors.push(`${rel} contains forbidden claim ${pattern}`);
    }
    if (/alex@(?!example\.com)[a-z0-9.-]+/i.test(text)) {
      errors.push(`${rel} may contain non-fictional sample email data`);
    }
  }
}

for (const rel of required.filter((item) => item.includes('.blueprint.json'))) {
  const spec = JSON.parse(await readFile(path.join(root, rel), 'utf8'));
  if (!spec.id || !Array.isArray(spec.modules) || spec.modules.length < 4) {
    errors.push(`${rel} lacks an id or complete module list`);
  }
  if (spec.native_make_import_tested !== false) {
    errors.push(`${rel} must not claim native Make import until tested`);
  }
}

const emailLibrary = await readFile(path.join(root, 'product/copy/email-library.md'), 'utf8');
for (const marker of ['### O1', '### O2', '### S1', '### S2', '### S3', '### N1', '### T1']) {
  if (!emailLibrary.includes(marker)) errors.push(`email library missing ${marker}`);
}

if (errors.length) {
  console.error(`CoachOps validation failed:\n- ${errors.join('\n- ')}`);
  process.exit(1);
}
console.log(`CoachOps validation passed (${required.length} required files, ${files.length} files scanned).`);
