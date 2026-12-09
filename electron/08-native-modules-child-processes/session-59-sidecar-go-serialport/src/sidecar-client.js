// Generic NDJSON sidecar client: spawns a process and correlates
// requests/responses by id, so concurrent requests are safe.
const { spawn } = require("child_process");
const path = require("path");
const { app } = require("electron");

class SidecarClient {
  /**
   * @param {string} name binary name, e.g. "sidecar-demo" (+ ".exe" on win)
   */
  constructor(name) {
    this.name = process.platform === "win32" && !name.endsWith(".exe")
      ? name + ".exe"
      : name;
    this.proc = null;
    this.buffer = "";
    this.pending = new Map();
    this.nextId = 1;
    this.ready = false;
  }

  binaryPath() {
    if (app.isPackaged) {
      return path.join(process.resourcesPath, this.name);
    }
    return path.join(__dirname, "sidecar-go", this.name);
  }

  start() {
    return new Promise((resolve, reject) => {
      const bin = this.binaryPath();
      this.proc = spawn(bin, [], { stdio: ["pipe", "pipe", "pipe"] });

      this.proc.on("error", (err) =>
        reject(new Error(`Cannot start sidecar '${bin}': ${err.message}. Build it first: cd sidecar-go && go build -o sidecar-demo .`)));
      this.proc.stderr.on("data", (d) => process.stderr.write(`[sidecar:err] ${d}`));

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
              const p = this.pending.get(msg.id);
              this.pending.delete(msg.id);
              msg.ok ? p.resolve(msg.data) : p.reject(new Error(msg.error || "sidecar error"));
            }
          } catch {
            process.stderr.write(`[sidecar:nonjson] ${line}\n`);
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

  request(payload, timeoutMs = 15000) {
    return new Promise((resolve, reject) => {
      if (!this.proc || !this.ready) return reject(new Error("sidecar not running"));
      const id = this.nextId++;
      this.pending.set(id, { resolve, reject });
      this.proc.stdin.write(JSON.stringify({ id, ...payload }) + "\n");
      setTimeout(() => {
        if (this.pending.has(id)) {
          this.pending.delete(id);
          reject(new Error("sidecar request timeout"));
        }
      }, timeoutMs);
    });
  }

  stop() {
    if (this.proc) {
      this.proc.stdin.end();
      setTimeout(() => this.proc && this.proc.kill(), 1500);
      this.proc = null;
      this.ready = false;
    }
  }
}

module.exports = { SidecarClient };
