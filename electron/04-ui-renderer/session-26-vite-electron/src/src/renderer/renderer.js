// Renderer entry — Vite bundles this
const info = document.getElementById("info");
info.textContent = `Platform: ${window.electronAPI.platform}, Electron: ${window.electronAPI.versions.electron}`;
console.log("Renderer loaded with Vite HMR");
