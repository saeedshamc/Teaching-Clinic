// Renderer for project structure demo

async function loadPaths() {
  const paths = await window.api.getAppPath();
  document.getElementById("paths").innerHTML = `
    <div><span>App Path:</span> ${paths.appPath}</div>
    <div><span>User Data:</span> ${paths.userData}</div>
    <div><span>Documents:</span> ${paths.documents}</div>
    <div><span>Downloads:</span> ${paths.downloads}</div>
    <div><span>Desktop:</span> ${paths.desktop}</div>
  `;
}

async function refreshLogs() {
  const logs = await window.api.getLogs();
  document.getElementById("logs").textContent = logs.join("\n") || "No logs";
}

document.addEventListener("DOMContentLoaded", () => {
  loadPaths();
  refreshLogs();
});
