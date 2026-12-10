// Structured logger with file output and level filtering.
const fs = require("fs");
const path = require("path");
const { app } = require("electron");

const LEVELS = { debug: 0, info: 1, warn: 2, error: 3 };
let minLevel = LEVELS.info;
let logFilePath = null;
const memoryLogs = []; // ring buffer for UI
const MAX_MEMORY = 500;

function getLogPath() {
  if (!logFilePath) {
    const dir = app.getPath("logs");
    if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
    logFilePath = path.join(dir, "app.log");
  }
  return logFilePath;
}

// Sensitive keys to redact
const SENSITIVE = /password|token|secret|key|auth|credential/i;

function sanitize(value, key = "") {
  if (SENSITIVE.test(key)) return "[REDACTED]";
  if (typeof value === "string" && value.length > 500) return value.slice(0, 500) + "...[truncated]";
  if (Array.isArray(value)) return value.map((v, i) => sanitize(v, `${key}[${i}]`));
  if (value && typeof value === "object") {
    return Object.fromEntries(
      Object.entries(value).map(([k, v]) => [k, sanitize(v, k)])
    );
  }
  return value;
}

function format(args) {
  return args.map(a => {
    if (a instanceof Error) {
      return { name: a.name, message: a.message, stack: a.stack };
    }
    if (typeof a === "object" && a !== null) return sanitize(a);
    return a;
  });
}

function write(level, args) {
  if (LEVELS[level] < minLevel) return;
  const entry = {
    ts: new Date().toISOString(),
    level,
    pid: process.pid,
    msg: format(args),
  };
  const line = JSON.stringify(entry);

  // Console (for dev)
  const prefix = `[${level.toUpperCase()}]`;
  if (level === "error") console.error(prefix, ...args);
  else if (level === "warn") console.warn(prefix, ...args);
  else console.log(prefix, ...args);

  // Memory (for UI)
  memoryLogs.push(entry);
  if (memoryLogs.length > MAX_MEMORY) memoryLogs.shift();

  // File (async, don't block)
  fs.appendFile(getLogPath(), line + "\n", (err) => {
    if (err) console.error("[logger] failed to write:", err.message);
  });
}

module.exports = {
  debug: (...a) => write("debug", a),
  info: (...a) => write("info", a),
  warn: (...a) => write("warn", a),
  error: (...a) => write("error", a),

  setLevel: (l) => { minLevel = LEVELS[l] ?? LEVELS.info; },
  getLevel: () => Object.keys(LEVELS).find(k => LEVELS[k] === minLevel),

  getRecent: (n = 100) => memoryLogs.slice(-n),
  clear: () => { memoryLogs.length = 0; },
  getPath: () => getLogPath(),
};
