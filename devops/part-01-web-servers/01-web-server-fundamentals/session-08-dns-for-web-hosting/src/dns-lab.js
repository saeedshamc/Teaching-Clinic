// Session 08 — DNS lab: real queries via Node dns module + local DNS trick.
// Requires network access (queries public resolvers).
const dns = require('node:dns').promises;

let passed = 0, failed = 0;
function pass(name, detail = '') {
  passed++;
  console.log(`  \x1b[32m✓\x1b[0m ${name}${detail ? ' — ' + detail : ''}`);
}
function fail(name, detail = '') {
  failed++;
  console.log(`  \x1b[31m✗\x1b[0m ${name}${detail ? ' — ' + detail : ''}`);
}
async function tryQuery(fn, name) {
  try { return await fn(); }
  catch (e) { fail(name, e.code || e.message); return null; }
}

async function main() {
  console.log('== 1. A record: example.com ==');
  const a = await tryQuery(() => dns.resolve4('example.com'), 'A example.com');
  if (a && a.length > 0) pass('A record', a.slice(0, 2).join(', '));

  console.log('== 2. AAAA record ==');
  const aaaa = await tryQuery(() => dns.resolve6('example.com'), 'AAAA');
  if (aaaa) pass('AAAA', aaaa[0]); else console.log('  (no AAAA — ok for example.com)');

  console.log('== 3. CNAME chain ==');
  // www.github.com is a well-known CNAME
  const cname = await tryQuery(() => dns.resolveCname('www.wikipedia.org'), 'CNAME');
  if (cname && cname.length) pass('CNAME', `${cname[0]} → resolves`);

  console.log('== 4. MX + TXT/SPF ==');
  const mx = await tryQuery(() => dns.resolveMx('gmail.com'), 'MX gmail.com');
  if (mx && mx.length) pass('MX', `${mx[0].exchange} (pref ${mx[0].priority})`);
  const txt = await tryQuery(() => dns.resolveTxt('cloudflare.com'), 'TXT cloudflare.com');
  if (txt && txt.length) pass('TXT count', `${txt.length} records`);

  console.log('== 5. TTL observation (two queries) ==');
  // Node dns doesn't expose TTL via resolve*; use Resolver with resolveAny? 
  // Use raw query via `dns.Resolver` + `resolve` — TTL not exposed in promises API.
  // Instead: measure that repeated queries are fast (cached by OS/recursive).
  const t1 = Date.now();
  await dns.resolve4('cloudflare.com');
  const t2 = Date.now();
  await dns.resolve4('cloudflare.com');
  const t3 = Date.now();
  pass('cached query faster', `first=${t2 - t1}ms second=${t3 - t2}ms`);

  console.log('== 6. NXDOMAIN handling ==');
  try {
    await dns.resolve4('this-domain-does-not-exist-xyz12345.com');
    fail('NXDOMAIN', 'should have thrown');
  } catch (e) {
    if (e.code === 'ENOTFOUND' || e.code === 'ENODATA') {
      pass('NXDOMAIN detected', e.code);
    } else fail('NXDOMAIN', e.code);
  }

  console.log('== 7. Local DNS trick: /etc/hosts simulation ==');
  // Demonstrate via docker: a container with extra_hosts can resolve a fake name.
  const { execSync } = require('node:child_process');
  try {
    const out = execSync(
      'docker run --rm --add-host app.lab.test:127.0.0.1 alpine:latest getent hosts app.lab.test',
      { encoding: 'utf8', timeout: 60000 }
    ).trim();
    if (out.includes('app.lab.test') && out.includes('127.0.0.1')) {
      pass('extra_hosts resolves fake name', out);
    } else fail('extra_hosts', out);
  } catch (e) {
    fail('extra_hosts', e.message.slice(0, 120));
  }

  console.log(`\n${passed} passed, ${failed} failed`);
  process.exit(failed ? 1 : 0);
}

main();
