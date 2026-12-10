const { exec } = require("child_process");

function getProcesses() {
  return new Promise((resolve) => {
    const cmd = process.platform === "win32" ? "tasklist /fo csv" : "ps aux";

    exec(cmd, { timeout: 10000, maxBuffer: 1024 * 1024 * 5 }, (err, stdout) => {
      if (err) {
        resolve([]);
        return;
      }

      if (process.platform === "win32") {
        // Parse CSV output from tasklist
        const lines = stdout.trim().split("\n").slice(1);
        const processes = lines.map(line => {
          const match = line.match(/"([^"]+)","(\d+)","([^"]*)","([^"]*)","([\d,]+)\s*K"/);
          if (!match) return null;
          return {
            pid: parseInt(match[2]),
            name: match[1],
            session: match[3],
            memory: parseInt(match[5].replace(/,/g, "")), // KB
            cpu: 0, // tasklist doesn't provide CPU
          };
        }).filter(Boolean);
        resolve(processes);
      } else {
        // Parse ps aux output
        const lines = stdout.trim().split("\n").slice(1);
        const processes = lines.map(line => {
          const parts = line.trim().split(/\s+/);
          if (parts.length < 11) return null;
          return {
            user: parts[0],
            pid: parseInt(parts[1]),
            cpu: parseFloat(parts[2]),
            memory: parseFloat(parts[3]),
            command: parts.slice(10).join(" "),
          };
        }).filter(Boolean);
        resolve(processes);
      }
    });
  });
}

function killProcess(pid) {
  return new Promise((resolve) => {
    const cmd = process.platform === "win32"
      ? `taskkill /PID ${pid} /F`
      : `kill -9 ${pid}`;

    exec(cmd, { timeout: 5000 }, (err) => {
      resolve({ ok: !err, pid, error: err?.message });
    });
  });
}

module.exports = { getProcesses, killProcess };
