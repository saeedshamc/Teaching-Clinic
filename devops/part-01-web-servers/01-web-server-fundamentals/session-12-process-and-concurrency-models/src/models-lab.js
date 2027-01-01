// Session 12 — concurrency models lab.
// Spins up three servers on localhost and compares parallel request latency:
//   serial   : one connection at a time (blocking accept loop)
//   threaded : thread per connection (simulated with async tasks — still bounded)
//   event    : nginx container serving static (real event-driven)
// We measure wall time for 5 parallel requests to a 300ms endpoint.
const net = require('node:net');
const http = require('node:http');
const { execSync } = require('node:child_process');
const { setTimeout: delay } = require('node:timers/promises');

const SLEEP_MS = 300;
const N = 5;

function httpResponse(body) {
  const b = Buffer.from(body);
  return Buffer.concat([
    Buffer.from(`HTTP/1.1 200 OK\r\nContent-Length: ${b.length}\r\nContent-Type: text/plain\r\nConnection: close\r\n\r\n`),
    b,
  ]);
}

// --- 1. Serial server: requests handled one at a time via a mutex queue ---
// (implemented with an http server + busy flag below)

// --- 2. "Threaded" server: accepts immediately, delays response per connection ---
// (Node is single-threaded; we simulate worker-pool concurrency with setTimeout
//  per connection — every accepted socket gets its own timer.)
function startConcurrent(port) {
  return new Promise((resolve) => {
    const srv = net.createServer((sock) => {
      sock.on('data', () => {});
      setTimeout(() => { sock.end(httpResponse('concurrent')); sock.destroy(); }, SLEEP_MS);
    });
    srv.listen(port, '127.0.0.1', () => resolve(srv));
  });
}

// --- 3. Event-driven: real nginx container ---
async function startNginx(port) {
  try {
    execSync(
      `docker run -d --rm --name sess12-nginx -p ${port}:80 nginx:alpine`,
      { stdio: 'pipe' }
    );
    await delay(2000);
    return { stop: () => execSync('docker stop sess12-nginx', { stdio: 'pipe' }) };
  } catch (e) {
    console.log('  (nginx container failed — skipping event test)');
    return null;
  }
}

function timeParallel(urls) {
  const t0 = Date.now();
  return Promise.all(urls.map((u) => fetch(u).then((r) => r.text())))
    .then((bodies) => ({ ms: Date.now() - t0, bodies }));
}

async function main() {
  console.log(`== Concurrency lab: ${N} parallel requests, ${SLEEP_MS}ms handler ==`);
  const results = {};

  console.log('\n== 1. Serial server (one at a time) ==');
  // True serial: http server that queues requests through a single mutex
  let busy = false; const queue = [];
  const serialHttp = http.createServer((req, res) => {
    queue.push(() => {
      setTimeout(() => { res.end('serial'); }, SLEEP_MS);
    });
    if (!busy) { busy = true; next(); }
    function next() {
      const job = queue.shift();
      if (!job) { busy = false; return; }
      job();
      // job ends response after SLEEP_MS then free the mutex
      setTimeout(next, SLEEP_MS);
    }
  });
  await new Promise((r) => serialHttp.listen(18101, '127.0.0.1', r));
  results.serial = await timeParallel(
    Array.from({ length: N }, () => 'http://127.0.0.1:18101/')
  );
  serialHttp.close();
  console.log(`  ${N} reqs took ${results.serial.ms}ms (≈ ${N * SLEEP_MS}ms expected)`);

  console.log('\n== 2. Concurrent server (all at once) ==');
  const conc = await startConcurrent(18102);
  results.concurrent = await timeParallel(
    Array.from({ length: N }, () => 'http://127.0.0.1:18102/')
  );
  conc.close();
  console.log(`  ${N} reqs took ${results.concurrent.ms}ms (≈ ${SLEEP_MS}ms expected)`);

  console.log('\n== 3. Event-driven nginx (static file) ==');
  const ngx = await startNginx(18103);
  if (ngx) {
    results.nginx = await timeParallel(
      Array.from({ length: N }, () => 'http://127.0.0.1:18103/')
    );
    console.log(`  ${N} reqs took ${results.nginx.ms}ms (static, near-instant)`);
    ngx.stop();
  }

  console.log('\n== Summary ==');
  console.log(`  serial:    ${results.serial.ms}ms`);
  console.log(`  concurrent:${results.concurrent.ms}ms`);
  if (results.nginx) console.log(`  nginx:     ${results.nginx.ms}ms`);
  const speedup = (results.serial.ms / results.concurrent.ms).toFixed(1);
  console.log(`\n  concurrent was ${speedup}× faster than serial for ${N} parallel reqs`);

  const pass = results.serial.ms > results.concurrent.ms && results.concurrent.ms < SLEEP_MS * 2;
  console.log(pass ? '\n  ✓ PASS: concurrency model matters' : '\n  ✗ FAIL');
  process.exit(pass ? 0 : 1);
}

main().catch((e) => { console.error(e); process.exit(1); });
