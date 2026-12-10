let history = [];
let allProcesses = [];
let cpuChartCtx = null;

// Canvas chart setup
function initChart() {
  const canvas = document.getElementById("cpu-chart");
  cpuChartCtx = canvas.getContext("2d");
}

function drawChart() {
  if (!cpuChartCtx || history.length < 2) return;

  const canvas = document.getElementById("cpu-chart");
  const ctx = cpuChartCtx;
  const w = canvas.width = canvas.offsetWidth * 2;
  const h = canvas.height = canvas.offsetHeight * 2;

  ctx.clearRect(0, 0, w, h);
  ctx.strokeStyle = "#89b4fa";
  ctx.lineWidth = 2;
  ctx.beginPath();

  const data = history.slice(-60).map(s => s.cpu);
  const max = Math.max(...data, 100);

  data.forEach((v, i) => {
    const x = (i / (data.length - 1)) * w;
    const y = h - (v / max) * h;
    i === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y);
  });
  ctx.stroke();
}

function updateStats(stats) {
  // CPU
  document.getElementById("cpu-value").textContent = `${stats.cpu}%`;
  document.getElementById("cpu-model").textContent = stats.system?.cpus?.model || "";
  updateBar("cpu-bar", stats.cpu);

  // Memory
  document.getElementById("mem-value").textContent = `${stats.memory.percent}%`;
  document.getElementById("mem-detail").textContent = `${stats.memory.used} / ${stats.memory.total} MB`;
  updateBar("mem-bar", stats.memory.percent);

  // Disk
  document.getElementById("disk-value").textContent = `${stats.disk.percent}%`;
  document.getElementById("disk-detail").textContent = `${stats.disk.used} / ${stats.disk.total} GB`;
  updateBar("disk-bar", stats.disk.percent);

  // Uptime
  document.getElementById("uptime-value").textContent = `${stats.system.uptime}h`;
  document.getElementById("platform-value").textContent = `${stats.system.platform} ${stats.system.arch}`;
}

function updateBar(id, value) {
  const bar = document.getElementById(id);
  bar.style.width = `${Math.min(100, value)}%`;
  bar.className = "bar-fill" + (value > 90 ? " critical" : value > 70 ? " warning" : "");
}

function renderProcesses(processes) {
  allProcesses = processes;
  filterProcesses();
}

function filterProcesses() {
  const filter = document.getElementById("proc-filter").value.toLowerCase();
  const filtered = allProcesses.filter(p =>
    p.name?.toLowerCase().includes(filter) || p.command?.toLowerCase().includes(filter)
  ).slice(0, 50); // Limit display

  document.getElementById("proc-count").textContent = `(${allProcesses.length} total)`;
  document.getElementById("proc-body").innerHTML = filtered.map(p => `
    <tr>
      <td>${p.pid}</td>
      <td>${p.name || p.command?.split(" ")[0] || "unknown"}</td>
      <td>${p.cpu?.toFixed(1) || "0"}%</td>
      <td>${p.memory ? (p.memory > 1024 ? `${(p.memory/1024).toFixed(0)} MB` : `${p.memory} KB`) : "-"}</td>
      <td><button class="btn btn-danger btn-sm" onclick="killProcess(${p.pid})">Kill</button></td>
    </tr>
  `).join("");
}

async function killProcess(pid) {
  if (!confirm(`Kill process ${pid}?`)) return;
  const result = await window.systemMonitor.killProcess(pid);
  alert(result.ok ? `Process ${pid} killed` : `Failed: ${result.error}`);
  refreshProcesses();
}

async function refreshProcesses() {
  const processes = await window.systemMonitor.listProcesses();
  renderProcesses(processes);
}

async function exportReport() {
  const result = await window.systemMonitor.exportReport();
  if (result.ok) alert(`Report saved to: ${result.path}`);
}

async function toggleAlerts() {
  const config = await window.systemMonitor.getAlertConfig();
  const cpuThreshold = prompt(`CPU alert threshold (current: ${config.cpu.threshold}%)`, config.cpu.threshold);
  if (cpuThreshold) {
    await window.systemMonitor.setAlertConfig("cpu", { threshold: parseInt(cpuThreshold) });
  }
}

// Real-time updates
window.systemMonitor.onStatsUpdate((data) => {
  history = data.history;
  updateStats(data.stats);
  drawChart();
  if (data.alerts?.length) {
    data.alerts.forEach(a => console.log(`Alert: ${a.type} at ${a.value}%`));
  }
});

// Initial load
window.addEventListener("DOMContentLoaded", async () => {
  initChart();
  const data = await window.systemMonitor.getStats();
  history = data.history;
  updateStats(data.stats);
  drawChart();
  refreshProcesses();
});
