// جلسه ۱۰ — Renderer Process
// این فایل در Chromium environment اجرا می‌شود
// Node.js APIs در دسترس نیست — فقط از طریق preload

console.log("Renderer Process: Script loaded");

// اطلاعات محیط از preload
if (window.env) {
  console.log("Environment:", window.env);
}

// بارگذاری App Info (sync IPC)
function loadAppInfo() {
  if (!window.electronAPI) {
    document.getElementById("app-info").innerHTML = "<p>electronAPI not available</p>";
    return;
  }

  const info = window.electronAPI.getAppInfo();
  const container = document.getElementById("app-info");

  container.innerHTML = `
    <div class="info-row">
      <span class="label">Version:</span>
      <span class="value">${info.version}</span>
    </div>
    <div class="info-row">
      <span class="label">Platform:</span>
      <span class="value">${info.platform}/${info.arch}</span>
    </div>
    <div class="info-row">
      <span class="label">Electron:</span>
      <span class="value">${info.electron}</span>
    </div>
    <div class="info-row">
      <span class="label">Chrome:</span>
      <span class="value">${info.chrome}</span>
    </div>
    <div class="info-row">
      <span class="label">Node:</span>
      <span class="value">${info.node}</span>
    </div>
  `;
}

// بارگذاری System Info (async IPC)
async function loadSystemInfo() {
  const container = document.getElementById("system-info");
  container.innerHTML = "<p>Loading...</p>";

  if (!window.electronAPI) {
    container.innerHTML = "<p>electronAPI not available</p>";
    return;
  }

  try {
    const info = await window.electronAPI.getSystemInfo();
    container.innerHTML = `
      <div class="info-row">
        <span class="label">CPUs:</span>
        <span class="value">${info.cpus}</span>
      </div>
      <div class="info-row">
        <span class="label">Total RAM:</span>
        <span class="value">${(info.totalMemory / 1024 / 1024 / 1024).toFixed(1)} GB</span>
      </div>
      <div class="info-row">
        <span class="label">Free RAM:</span>
        <span class="value">${(info.freeMemory / 1024 / 1024 / 1024).toFixed(1)} GB</span>
      </div>
      <div class="info-row">
        <span class="label">Uptime:</span>
        <span class="value">${info.uptime.toFixed(0)}s</span>
      </div>
      <div class="info-row">
        <span class="label">Hostname:</span>
        <span class="value">${info.hostname}</span>
      </div>
    `;
  } catch (error) {
    container.innerHTML = `<p style="color: #ff6b6b;">Error: ${error.message}</p>`;
  }
}

// بارگذاری Environment Info
function loadEnvInfo() {
  const container = document.getElementById("env-info");

  if (!window.env) {
    container.innerHTML = "<p>env not available</p>";
    return;
  }

  container.innerHTML = `
    <div class="info-row">
      <span class="label">Platform:</span>
      <span class="value">${window.env.platform}</span>
    </div>
    <div class="info-row">
      <span class="label">Electron:</span>
      <span class="value">${window.env.version}</span>
    </div>
    <div class="info-row">
      <span class="label">Node:</span>
      <span class="value">${window.env.nodeVersion}</span>
    </div>
    <div class="info-row">
      <span class="label">Chrome:</span>
      <span class="value">${window.env.chromeVersion}</span>
    </div>
  `;
}

//DOMContentLoaded
document.addEventListener("DOMContentLoaded", () => {
  console.log("Renderer: DOMContentLoaded");
  loadAppInfo();
  loadEnvInfo();
});

// Export برای testing
if (typeof module !== "undefined") {
  module.exports = { loadAppInfo, loadSystemInfo, loadEnvInfo };
}
