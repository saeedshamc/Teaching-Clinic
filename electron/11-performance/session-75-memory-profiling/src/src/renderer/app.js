const out = (t) => document.getElementById('result').textContent = t;
let leaked = [];

function fmt(mb) { return mb >= 1024 ? (mb/1024).toFixed(1)+' GB' : mb.toFixed(1)+' MB'; }

async function update(data) {
  const main = data.main;
  document.getElementById('main-mem').innerHTML =
    `RSS: ${fmt(main.rss/1048576)}<br>Heap: ${fmt(main.heapUsed/1048576)} / ${fmt(main.heapTotal/1048576)}<br>External: ${fmt(main.external/1048576)}`;

  const heapPct = (main.heapUsed / main.heapTotal * 100).toFixed(0);
  const bar = document.getElementById('heap-bar');
  bar.style.width = heapPct + '%';
  bar.className = 'mem-fill ' + (heapPct > 80 ? 'danger' : heapPct > 60 ? 'warn' : '');
  document.getElementById('heap-label').textContent = heapPct + '%';

  // Processes table
  document.getElementById('procs').innerHTML =
    '<tr><th>Type</th><th>PID</th><th>Mem</th><th>CPU%</th></tr>' +
    data.processes.map(p =>
      `<tr><td>${p.type}</td><td>${p.pid}</td><td>${fmt(p.memoryMB)}</td><td>${p.cpu.toFixed(1)}</td></tr>`
    ).join('');

  // Renderer memory
  try {
    const r = await window.mem.renderer();
    if (r) {
      document.getElementById('renderer-mem').innerHTML =
        `Used: ${r.usedMB} MB / Total: ${r.totalMB} MB / Limit: ${r.limitMB} MB`;
      const pct = (parseFloat(r.usedMB) / parseFloat(r.limitMB) * 100).toFixed(0);
      const rb = document.getElementById('r-bar');
      rb.style.width = pct + '%';
      rb.className = 'mem-fill ' + (pct > 80 ? 'danger' : pct > 60 ? 'warn' : '');
      document.getElementById('r-label').textContent = pct + '%';
    }
  } catch {}
}

window.mem.onUpdate(update);

async function gc() {
  const r = await window.mem.gc();
  out(r.gc ? 'GC forced' : 'GC not available (need --expose-gc)');
  setTimeout(update, 500);
}

async function snapshot() {
  const s = await window.mem.snapshot();
  out(JSON.stringify(s, null, 2));
}

function leakTest() {
  // Simulate a memory leak — keep references alive
  for (let i = 0; i < 10000; i++) {
    leaked.push(new Array(1000).fill(i));
  }
  out(`Leaked ${leaked.length} arrays (~${(leaked.length*1000*8/1048576).toFixed(1)} MB)`);
}

function clearLeak() {
  leaked = [];
  out('Leak cleared — watch heap drop after GC');
}
