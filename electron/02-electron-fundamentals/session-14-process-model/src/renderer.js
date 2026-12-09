async function loadProcessInfo() {
  const info = await window.processAPI.getProcessInfo();
  document.getElementById("process-info").textContent = JSON.stringify(info, null, 2);
}

async function startUtility() {
  await window.processAPI.startUtility();
  document.getElementById("utility-info").textContent = "Started";
}

async function stopUtility() {
  await window.processAPI.stopUtility();
  document.getElementById("utility-info").textContent = "Stopped";
}

async function sendCompute() {
  const data = Array.from({ length: 10000 }, (_, i) => i);
  await window.processAPI.sendToUtility({ action: "compute", items: data });
}

async function crashRenderer() {
  await window.processAPI.crashRenderer();
}

window.processAPI.onUtilityResult((result) => {
  const el = document.getElementById("utility-results");
  el.textContent += `\n[${new Date().toLocaleTimeString()}] ${JSON.stringify(result)}`;
});

document.addEventListener("DOMContentLoaded", loadProcessInfo);
