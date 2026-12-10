// Entry point — small initial bundle, heavy modules lazy-loaded.
import { formatBytes } from "./utils.js";

const content = document.getElementById("content");
const chunksEl = document.getElementById("chunks");
const loadedChunks = new Set();

// Track loaded chunks via performance API
function trackChunks() {
  const resources = performance.getEntriesByType("resource");
  resources.forEach(r => {
    if (r.name.includes(".js") && !loadedChunks.has(r.name)) {
      loadedChunks.add(r.name);
      const size = r.transferSize || r.encodedBodySize || 0;
      chunksEl.innerHTML += `<span class="chunk">${r.name.split("/").pop()} (${formatBytes(size)})</span>`;
    }
  });
}

// Expose lazy loaders globally for demo
window.loadChart = async () => {
  const t0 = performance.now();
  const { renderChart } = await import("./modules/chart.js");
  const duration = performance.now() - t0;
  content.innerHTML = "";
  content.appendChild(renderChart([5, 12, 8, 15, 20, 10, 18]));
  content.innerHTML += `<p style="color:#6c7086">Loaded in ${duration.toFixed(1)}ms</p>`;
  trackChunks();
};

window.loadEditor = async () => {
  const t0 = performance.now();
  const { createEditor } = await import("./modules/editor.js");
  const duration = performance.now() - t0;
  content.innerHTML = "";
  content.appendChild(createEditor());
  content.innerHTML += `<p style="color:#6c7086">Loaded in ${duration.toFixed(1)}ms</p>`;
  trackChunks();
};

window.loadSettings = async () => {
  const t0 = performance.now();
  const { renderSettings } = await import("./modules/settings.js");
  const duration = performance.now() - t0;
  content.innerHTML = "";
  content.appendChild(renderSettings());
  content.innerHTML += `<p style="color:#6c7086">Loaded in ${duration.toFixed(1)}ms</p>`;
  trackChunks();
};

// Bundle info
const resources = performance.getEntriesByType("resource");
const jsSize = resources
  .filter(r => r.name.endsWith(".js"))
  .reduce((sum, r) => sum + (r.transferSize || r.encodedBodySize || 0), 0);
document.getElementById("bundle-info").textContent =
  `Initial JS: ${formatBytes(jsSize)} | Heap: ${(performance.memory?.usedJSHeapSize/1048576 || 0).toFixed(1)} MB`;

trackChunks();
