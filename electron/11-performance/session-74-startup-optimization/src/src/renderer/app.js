async function refresh() {
  const t = await window.api.perf.timings();
  const rows = Object.entries(t).map(([k,v]) =>
    `<tr><td>${k}</td><td>${v}ms</td></tr>`
  ).join('');
  document.getElementById('timings').innerHTML =
    `<tr><th>Milestone</th><th>Time</th></tr>` + rows;
}

async function markRenderer() {
  await window.api.perf.mark('renderer-interactive');
  refresh();
}

// Auto-refresh on load
refresh();
