const out = (t, ok=true) => {
  document.getElementById('result').innerHTML =
    `<span style="color:${ok?'#a6e3a1':'#f38ba8'}">${t}</span>`;
};

async function openRemote() {
  const url = document.getElementById('url').value.trim();
  try {
    const r = await window.api.openRemote(url);
    out(r.ok ? 'Remote window opened (sandboxed, no preload)' : 'Failed');
  } catch (e) {
    out('Error: ' + e.message, false);
  }
}
