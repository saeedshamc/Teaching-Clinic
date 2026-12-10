const out = (t) => document.getElementById('result').textContent = t;

// These errors will be caught by preload's error handlers and sent to main
function throwSync() {
  console.log("About to throw sync error");
  throw new Error("Sync error from renderer");
}

async function throwAsync() {
  console.log("About to throw async error");
  try {
    await window.api.debug.asyncError();
  } catch(e) {
    out("Caught: " + e.message);
    console.error("Async IPC error:", e.message);
  }
}

function infiniteLoop() {
  console.warn("Starting infinite loop — renderer will become unresponsive!");
  while(true) { /* busy wait */ }
}

async function getState() {
  const s = await window.api.debug.getState();
  out(JSON.stringify({
    uptime: s.uptime.toFixed(1)+"s",
    heapMB: (s.memory.heapUsed/1048576).toFixed(1),
    electron: s.versions.electron,
    node: s.versions.node,
  }, null, 2));
}

function rendererError() {
  // This error happens in renderer, caught by preload's window.onerror
  setTimeout(() => {
    const el = document.getElementById('nonexistent');
    el.textContent = "boom"; // TypeError
  }, 100);
}
