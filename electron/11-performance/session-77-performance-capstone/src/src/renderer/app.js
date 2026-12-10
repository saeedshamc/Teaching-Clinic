// Renderer — uses virtual scrolling for large lists.

const resultsEl = document.getElementById("results");
let items = [];

// Virtual scrolling — only render visible items
function renderVirtualList(container, data, itemHeight = 30) {
  container.innerHTML = "";
  const visibleCount = Math.ceil(container.clientHeight / itemHeight) + 5;
  const fragment = document.createDocumentFragment();

  // Spacer for total height
  const spacer = document.createElement("div");
  spacer.style.height = `${data.length * itemHeight}px`;
  spacer.style.position = "relative";

  const visible = data.slice(0, visibleCount);
  const list = document.createElement("div");
  list.style.position = "absolute";
  list.style.top = "0";
  list.style.width = "100%";

  visible.forEach((item, i) => {
    const el = document.createElement("div");
    el.style.cssText = `height:${itemHeight}px;line-height:${itemHeight}px;padding:0 10px;border-bottom:1px solid #45475a;font-family:monospace;font-size:12px`;
    el.textContent = item;
    list.appendChild(el);
  });

  spacer.appendChild(list);
  fragment.appendChild(spacer);
  container.appendChild(fragment);
}

window.runBench = async () => {
  const result = await window.api.runBenchmark();
  const mem = result.memoryMB;
  const startupPass = result.startupMs < 1000;
  const memPass = mem.rss < 150;

  resultsEl.innerHTML = `
    <h3>Benchmark Results</h3>
    <div class="metric"><span class="label">Startup Time</span>
      <span class="value ${startupPass ? "pass" : "fail"}">${result.startupMs.toFixed(0)}ms ${startupPass ? "✅" : "❌"}</span></div>
    <div class="metric"><span class="label">Memory RSS</span>
      <span class="value ${memPass ? "pass" : "fail"}">${mem.rss}MB ${memPass ? "✅" : "❌"}</span></div>
    <div class="metric"><span class="label">Heap Used</span>
      <span class="value">${mem.heapUsed}MB</span></div>
    <div class="metric"><span class="label">Heap Total</span>
      <span class="value">${mem.heapTotal}MB</span></div>
    ${result.memoryAfterGC ? `<div class="metric"><span class="label">Heap After GC</span>
      <span class="value">${result.memoryAfterGC}MB</span></div>` : ""}
    <h4 style="margin-top:15px">Lazy Module Load Times</h4>
    ${result.lazyModules.map(m =>
      `<div class="metric"><span class="label">${m.path}</span>
       <span class="value">${m.loadTime}ms</span></div>`
    ).join("")}
    <p style="color:#6c7086;margin-top:10px">Bench total: ${result.totalBenchMs.toFixed(1)}ms</p>
  `;
};

window.simulateLoad = () => {
  items = Array.from({length: 1000}, (_, i) => `Item ${i}: ${Math.random().toString(36).slice(2,8)}`);
  const container = document.createElement("div");
  container.style.cssText = "height:300px;overflow-y:auto;border:1px solid #45475a;border-radius:8px;margin-top:10px";
  resultsEl.appendChild(container);

  const t0 = performance.now();
  renderVirtualList(container, items);
  const duration = performance.now() - t0;

  const info = document.createElement("p");
  info.style.color = "#6c7086";
  info.textContent = `Rendered ${items.length} items (virtual) in ${duration.toFixed(1)}ms`;
  resultsEl.appendChild(info);
};

window.gc = () => {
  if (window.gc) {
    window.gc();
    resultsEl.innerHTML += `<p style="color:#a6e3a1">GC forced</p>`;
  } else {
    resultsEl.innerHTML += `<p style="color:#f38ba8">GC not exposed (need --js-flags=--expose-gc)</p>`;
  }
};

// Listen for startup time
if (window.api?.onStartupTime) {
  window.api.onStartupTime(t => {
    console.log(`App startup: ${t}ms`);
  });
}
