// Renderer for BrowserWindow demo

async function minimizeWindow() {
  await window.windowAPI.minimize();
}

async function maximizeWindow() {
  await window.windowAPI.maximize();
}

async function fullscreenWindow() {
  await window.windowAPI.fullscreen();
}

async function toggleDevTools() {
  await window.windowAPI.devtools();
}

async function createModal() {
  await window.windowAPI.createModal();
}

async function createSecond() {
  await window.windowAPI.createSecond();
}

async function closeWindow() {
  await window.windowAPI.close();
}

async function showWindowCount() {
  const count = await window.windowAPI.getWindowCount();
  const state = await window.windowAPI.getWindowState();
  document.getElementById("window-state").textContent = JSON.stringify(
    { count, state },
    null,
    2
  );
}

async function runJS() {
  const result = await window.windowAPI.executeJS("document.title");
  document.getElementById("js-result").textContent = `document.title = "${result}"`;
}

// Load initial state
document.addEventListener("DOMContentLoaded", async () => {
  const state = await window.windowAPI.getWindowState();
  document.getElementById("window-state").textContent = JSON.stringify(state, null, 2);
});
