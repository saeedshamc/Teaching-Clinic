// Sidecar manager: spawns a Python process and talks NDJSON over stdio.
const { spawn } = require("child_process");
const path = require("path");
const fs = require("fs");

const PYTHON_CANDIDATES = process.platform === "win32"
  ? ["python", "py", "python3"]
  : ["python3", "python"];

class PythonSidecar {
  constructor(scriptPath) {
    this.scriptPath = scriptPath;
    this.proc = null;
    this.buffer = "";
    this.pending = new Map(); // id -> {resolve, reject}
    this.nextId = 1;
    this.ready = false;
  }

  findPython() {
    for (const cmd of PYTHON_CANDIDATES) {
      try {
        const probe = spawn(cmd, ["--version"], { stdio: "ignore" });
        // We can't synchronously check exit code; instead rely on spawn 'error' event.
        probe.on("error", () => {});
        probe.kill();
        return cmd; // optimistic; real check happens on spawn error
      } catch {
        // try next
      }
    }
    return PYTHON_CANDIDATES[0];
  }

  start() {
    return new Promise((resolve, reject) => {
      const python = this.findPython();
      const args = ["-u", this.scriptPath]; // -u: unbuffered stdout
      this.proc = spawn(python, args, { stdio: ["pipe", "pipe", "pipe"] });

      this.proc.on("error", (err) => {
        reject(new Error(`Failed to start python (${python}): ${err.message}. Is Python installed?`));
      });

      this.proc.stderr.on("data", (d) => {
        process.stderr.write(`[sidecar:err] ${d}`);
      });

      this.proc.stdout.on("data", (d) => {
        this.buffer += d.toString("utf8");
        let idx;
        while ((idx = this.buffer.indexOf("\n")) >= 0) {
          const line = this.buffer.slice(0, idx).trim();
          this.buffer = this.buffer.slice(idx + 1);
          if (!line) continue;
          try {
            const msg = JSON.parse(line);
            if (msg.id && this.pending.has(msg.id)) {
              const { resolve: res, reject: rej } = this.pending.get(msg.id);
              this.pending.delete(msg.id);
              msg.ok === false ? rej(new Error(msg.error || "sidecar error")) : res(msg);
            } else {
              // unsolicited message (e.g. log line as JSON)
              this.onMessage && this.onMessage(msg);
            }
          } catch {
            // non-JSON stdout line — log and ignore
            process.stderr.write(`[sidecar:out-nonjson] ${line}\n`);
          }
        }
      });

      this.proc.on("exit", (code) => {
        this.ready = false;
        for (const [, p] of this.pending) p.reject(new Error(`sidecar exited (${code})`));
        this.pending.clear();
      });

      this.ready = true;
      resolve();
    });
  }

  // Send a record and wait for the correlated response.
  // Our python processor is stateless per line, so we match by order:
  // simplest robust approach — one request at a time is enforced by caller.
  send(record) {
    return new Promise((resolve, reject) => {
      if (!this.proc || !this.ready) return reject(new Error("sidecar not running"));
      const id = this.nextId++;
      this.pending.set(id, { resolve, reject });
      this.proc.stdin.write(JSON.stringify({ id, ...record }) + "\n");
      // Timeout guard
      setTimeout(() => {
        if (this.pending.has(id)) {
          this.pending.delete(id);
          reject(new Error("sidecar request timeout"));
        }
      }, 10000);
    });
  }

  stop() {
    if (this.proc) {
      this.proc.stdin.end();
      setTimeout(() => this.proc && this.proc.kill(), 2000);
      this.proc = null;
      this.ready = false;
    }
  }
}

module.exports = { PythonSidecar, PYTHON_CANDIDATES };
