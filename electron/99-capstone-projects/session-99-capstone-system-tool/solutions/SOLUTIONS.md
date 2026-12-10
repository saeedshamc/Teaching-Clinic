# پاسخ تمرین‌ها — جلسه ۹۹

## آسان
۱. `os.cpus()` timestamps:
```js
function getCPUUsagePrecise() {
  const cpus = os.cpus();
  let idle = 0, total = 0;
  cpus.forEach(cpu => {
    for (const type in cpu.times) {
      total += cpu.times[type];
    }
    idle += cpu.times.idle;
  });
  const idleRatio = idle / total;
  return Math.round((1 - idleRatio) * 100);
}
```

۲. Memory chart — same canvas, different data:
```js
function drawMemoryChart() {
  const data = history.map(s => s.memory.percent);
  // same drawChart logic with different data
}
```

۳. Process sort:
```js
function sortProcesses(list, key) {
  return [...list].sort((a, b) => {
    if (key === "memory") return (b.memory || 0) - (a.memory || 0);
    if (key === "cpu") return (b.cpu || 0) - (a.cpu || 0);
    return 0;
  });
}
```

## متوسط
۴. Disk space alert:
```js
if (stats.disk.free < 1024) { // less than 1GB free
  fireAlert("disk", "Low disk space", `${stats.disk.free}GB free`);
}
```

۵. Process tree — parse parent PID:
```js
// ps aux has PPID column
const processes = parsePsAux(); // {pid, ppid, name, ...}
function buildTree(procs) {
  const tree = {};
  procs.forEach(p => {
    if (!tree[p.ppid]) tree[p.ppid] = [];
    tree[p.ppid].push(p);
  });
  return tree;
}
```

۶. CSV export:
```js
const csv = ["timestamp,cpu,memory_percent,disk_percent"]
  .concat(history.map(s => `${s.timestamp},${s.cpu},${s.memory.percent},${s.disk.percent}`))
  .join("\n");
fs.writeFileSync(path, csv);
```

## سخت
۷. SQLite history:
```js
const Database = require("better-sqlite3");
const db = new Database("stats.db");
db.exec(`CREATE TABLE IF NOT EXISTS stats (
  id INTEGER PRIMARY KEY, timestamp INTEGER, cpu REAL, mem REAL, disk REAL
)`);
// Insert on each poll, query for charts
```

۸. WebSocket remote:
```js
// Server receives stats from multiple machines
const ws = new WebSocket("ws://monitor-server:8080");
ws.on("open", () => ws.send(JSON.stringify({ hostname, stats })));
```

۹. Real CPU per process:
```js
// Linux: read /proc/[pid]/stat twice, calculate delta
// Windows: use typeperf or WMI
// Complex — requires sampling over time
```
