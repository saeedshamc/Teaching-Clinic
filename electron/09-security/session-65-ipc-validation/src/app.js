const out = (t) => document.getElementById('result').textContent = t;
const notesEl = document.getElementById('notes');
const auditEl = document.getElementById('audit');

async function render() {
  const notes = await window.api.listNotes();
  notesEl.innerHTML = notes.map(n =>
    `<div class="note"><span>${n.title} <span class="badge">${n.priority}</span></span><button onclick="del('${n.id}')">×</button></div>`
  ).join('') || '<i>No notes</i>';
}

async function addNote() {
  const title = document.getElementById('title').value;
  const tags = document.getElementById('tags').value.split(',').map(t=>t.trim()).filter(Boolean);
  const priority = document.getElementById('priority').value;
  try {
    const n = await window.api.addNote(title, tags, priority);
    out(`Added: ${n.id} "${n.title}"`);
    render();
  } catch(e) { out('ERR: ' + e.message); }
}

async function addBad() {
  try { await window.api.addNote(''); out('Should have failed!'); }
  catch(e) { out('Correctly rejected: ' + e.message); }
}

async function del(id) { await window.api.deleteNote(id); render(); }

async function checkFile() {
  const p = document.getElementById('fpath').value;
  try {
    const r = await window.api.checkFile(p);
    document.getElementById('file-result').innerHTML = `<span class="${r.exists?'audit-ok':'audit-err'}">${JSON.stringify(r)}</span>`;
  } catch(e) { document.getElementById('file-result').innerHTML = `<span class="audit-err">${e.message}</span>`; }
}

async function checkBad() {
  try { await window.api.checkFile('../../../etc/passwd'); out('Path traversal allowed! BAD'); }
  catch(e) { out('Path traversal blocked: ' + e.message); }
}

async function loadAudit() {
  const log = await window.api.getAuditLog();
  auditEl.innerHTML = log.slice().reverse().map(e =>
    `<div class="${e.ok?'audit-ok':'audit-err'}">${e.ts.slice(11,19)} ${e.channel} ${e.ok?'✓':'✗ '+(e.error||'')}</div>`
  ).join('') || 'No entries';
}

render();
loadAudit();
