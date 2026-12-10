const os = require("os");
const { exec } = require("child_process");

// CPU usage calculation
let lastCPU = process.cpuUsage();
let lastTime = Date.now();

function getCPUUsage() {
  const now = Date.now();
  const current = process.cpuUsage();
  const elapsed = (now - lastTime) / 1000; // seconds

  const userDiff = (current.user - lastCPU.user) / 1000; // ms to s
  const systemDiff = (current.system - lastCPU.system) / 1000;
  const totalDiff = userDiff + systemDiff;

  // Normalize by elapsed time and core count
  const cores = os.cpus().length;
  const usage = Math.min(100, (totalDiff / (elapsed * cores)) * 100);

  lastCPU = current;
  lastTime = now;

  return Math.round(usage * 10) / 10;
}

function getMemoryUsage() {
  const total = os.totalmem();
  const free = os.freemem();
  const used = total - free;
  return {
    total: Math.round(total / 1024 / 1024),
    free: Math.round(free / 1024 / 1024),
    used: Math.round(used / 1024 / 1024),
    percent: Math.round((used / total) * 100),
  };
}

function getDiskUsage() {
  return new Promise((resolve) => {
    const cmd = process.platform === "win32"
      ? 'wmic logicaldisk get size,freespace,caption'
      : 'df -h / | tail -1';

    exec(cmd, { timeout: 5000 }, (err, stdout) => {
      if (err) {
        resolve({ total: 0, free: 0, used: 0, percent: 0 });
        return;
      }

      if (process.platform === "win32") {
        // Parse wmic output
        const lines = stdout.trim().split("\n").slice(1);
        const disks = lines.map(line => {
          const [caption, free, size] = line.trim().split(/\s+/);
          const totalBytes = parseInt(size) || 0;
          const freeBytes = parseInt(free) || 0;
          return {
            mount: caption,
            total: Math.round(totalBytes / 1024 / 1024 / 1024),
            free: Math.round(freeBytes / 1024 / 1024 / 1024),
            used: Math.round((totalBytes - freeBytes) / 1024 / 1024 / 1024),
            percent: totalBytes > 0 ? Math.round(((totalBytes - freeBytes) / totalBytes) * 100) : 0,
          };
        });
        resolve(disks[0] || { total: 0, free: 0, used: 0, percent: 0 });
      } else {
        // Parse df output
        const parts = stdout.trim().split(/\s+/);
        const [size, used, avail, percent] = parts.slice(1);
        resolve({
          mount: parts[5] || "/",
          total: parseSize(size),
          free: parseSize(avail),
          used: parseSize(used),
          percent: parseInt(percent) || 0,
        });
      }
    });
  });
}

function parseSize(size) {
  const match = size.match(/([\d.]+)([KMGTP]?)/);
  if (!match) return 0;
  const value = parseFloat(match[1]);
  const unit = match[2];
  const multipliers = { "": 1, K: 1024, M: 1024 ** 2, G: 1024 ** 3, T: 1024 ** 4 };
  return Math.round((value * (multipliers[unit] || 1)) / 1024 / 1024); // to MB
}

function getSystemInfo() {
  return {
    platform: os.platform(),
    arch: os.arch(),
    hostname: os.hostname(),
    osType: os.type(),
    osRelease: os.release(),
    uptime: Math.round(os.uptime() / 3600), // hours
    cpus: os.cpus().map(c => ({
      model: c.model,
      speed: c.speed,
      cores: os.cpus().length,
    }))[0],
    totalMemory: Math.round(os.totalmem() / 1024 / 1024),
  };
}

module.exports = {
  getCPUUsage,
  getMemoryUsage,
  getDiskUsage,
  getSystemInfo,
};
