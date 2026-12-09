// Renderer for lifecycle demo

async function loadDeepLinkInfo() {
  const info = await window.lifecycle.getDeepLinkInfo();
  document.getElementById("deep-link-info").innerHTML = `
    <p>Protocol: <strong>${info.protocol}</strong></p>
    <p>Platform: <strong>${info.platform}</strong></p>
    <p>Packaged: <strong>${info.isPackaged}</strong></p>
  `;
}

function logDeepLink(data) {
  const log = document.getElementById("deep-link-log");
  const time = new Date().toLocaleTimeString();
  log.textContent += `\n[${time}] Action: ${data.action}, Params: ${JSON.stringify(data.params)}`;
  log.scrollTop = log.scrollHeight;
}

document.addEventListener("DOMContentLoaded", () => {
  loadDeepLinkInfo();
  window.lifecycle.onDeepLink(logDeepLink);
});
