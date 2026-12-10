const logsEl = document.getElementById('logs');
const out = (t) => document.getElementById('result').textContent = t;

function renderLogs(logs) {
  logsEl.innerHTML = logs.slice().reverse().map(e =>
    `<div class="log-${e.level}">[${e.ts.slice(11,19)}] ${e.level.toUpperCase()} ${JSON.stringify(e.msg)}</div>`
  ).join('') || '<i>No logs</i>';
}

async function loadLogs() {
  const logs = await window.api.logs.list(200);
  renderLogs(logs);
}

async function clearLogs() {
  await window.api.logs.clear();
  loadLogs();
}

async function setLevel() {
  const level = document.getElementById('level').value;
  await window.api.logs.setLevel(level);
  out('Level set to ' + level);
}

function throwSync() {
  console.log('About to throw sync error');
  throw new Error('Sync test error');
}

async function throwAsync() {
  try { await window.api.test.asyncError(); }
  catch(e) { out('Caught: ' + e.message); console.error('Async error:', e.message); }
}

async function captureMsg() {
  await window.api.test.capture('Test capture message');
  out('Message captured');
}

// Auto-refresh logs every 2s
setInterval(loadLogs, 2000);
loadLogs();
