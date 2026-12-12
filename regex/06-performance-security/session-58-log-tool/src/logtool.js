'use strict';

/** جلسهٔ ۵۸: پروژهٔ نهایی — پارسر لاگ با اعتبارسنجی و گزارش. */

const WEB_RE = new RegExp(
  '^(?<ip>\\S+) \\S+ \\S+ \\[(?<time>[^\\]]+)\\] "(?<method>[A-Z]+) (?<path>\\S+)' +
    '(?: HTTP/(?<version>\\d\\.\\d))?" (?<status>\\d{3}) (?<bytes>\\d+|-)' +
    '(?: "(?<referer>[^"]*)" "(?<agent>[^"]*)")?\\s*$',
);
const SYSLOG_RE =
  /^(?<time>[A-Z][a-z]{2} +\d{1,2} \d{2}:\d{2}:\d{2}) (?<host>\S+) (?<program>[^:\[]+)(?:\[(?<pid>\d+)\])?: (?<message>.*)$/;
const IPV4_RE = /^(?:25[0-5]|2[0-4]\d|1\d{2}|[1-9]?\d)(?:\.(?:25[0-5]|2[0-4]\d|1\d{2}|[1-9]?\d)){3}$/;
const LEVEL_RE = /\b(ERROR|WARN|INFO|DEBUG|FATAL)\b/;
const MAX_LINE = 8192;

function text(value) {
  return String(value ?? '');
}

function parseWeb(line) {
  const m = WEB_RE.exec(text(line));
  if (!m) return null;
  const g = m.groups;
  const validIp = IPV4_RE.test(g.ip);
  return {
    kind: 'web',
    ip: g.ip,
    validIp,
    time: g.time,
    method: g.method,
    path: g.path,
    version: g.version ?? '',
    status: Number(g.status),
    bytes: g.bytes === '-' ? 0 : Number(g.bytes),
    agent: g.agent ?? '',
  };
}

function parseSyslog(line) {
  const m = SYSLOG_RE.exec(text(line));
  if (!m) return null;
  const g = m.groups;
  const level = LEVEL_RE.exec(g.message);
  return {
    kind: 'syslog',
    time: g.time.trim(),
    host: g.host,
    program: g.program.trim(),
    pid: g.pid ? Number(g.pid) : null,
    message: g.message,
    level: level ? level[1] : '',
  };
}

function parseLine(line) {
  const raw = text(line);
  if (raw.length > MAX_LINE) return { kind: 'error', reason: 'too-long' };
  const trimmed = raw.trim();
  if (!trimmed) return { kind: 'error', reason: 'empty' };
  return parseWeb(trimmed) || parseSyslog(trimmed) || { kind: 'error', reason: 'unparsed' };
}

function parseLog(source) {
  const lines = text(source).split(/\r?\n/);
  const entries = [];
  const errors = [];
  lines.forEach((line, index) => {
    if (!line.trim()) return;
    const entry = parseLine(line);
    if (entry.kind === 'error') errors.push({ line: index + 1, reason: entry.reason, text: line });
    else entries.push(entry);
  });
  return { entries, errors };
}

function countBy(values) {
  const map = new Map();
  for (const value of values) map.set(value, (map.get(value) || 0) + 1);
  return [...map.entries()].sort((a, b) => b[1] - a[1] || String(a[0]).localeCompare(String(b[0])));
}

function summarize(entries) {
  const web = entries.filter((entry) => entry.kind === 'web');
  const sys = entries.filter((entry) => entry.kind === 'syslog');
  const status = { ok: 0, client: 0, server: 0 };
  let bytes = 0;
  for (const entry of web) {
    bytes += entry.bytes;
    if (entry.status < 400) status.ok += 1;
    else if (entry.status < 500) status.client += 1;
    else status.server += 1;
  }
  return {
    total: entries.length,
    web: web.length,
    syslog: sys.length,
    status,
    bytes,
    topPaths: countBy(web.map((entry) => entry.path)).slice(0, 3).map(([path, count]) => ({ path, count })),
    topIps: countBy(web.map((entry) => entry.ip)).slice(0, 3).map(([ip, count]) => ({ ip, count })),
    levels: countBy(sys.map((entry) => entry.level).filter(Boolean)).map(([level, count]) => ({ level, count })),
  };
}

function toCSV(entries) {
  const rows = [['kind', 'time', 'value', 'status', 'bytes']];
  for (const entry of entries) {
    if (entry.kind === 'web') rows.push(['web', entry.time, `${entry.method} ${entry.path}`, entry.status, entry.bytes]);
    else rows.push(['syslog', entry.time, `${entry.program}: ${entry.message}`, '', '']);
  }
  return rows.map((row) => row.map((cell) => (/[",\n]/.test(String(cell)) ? `"${String(cell).replace(/"/g, '""')}"` : cell)).join(',')).join('\n');
}

function report(result) {
  const stats = summarize(result.entries);
  const lines = [
    `خطوط: ${stats.total} (وب: ${stats.web}، syslog: ${stats.syslog})`,
    `وضعیت: 2xx/3xx=${stats.status.ok} 4xx=${stats.status.client} 5xx=${stats.status.server}`,
    `حجم پاسخ: ${stats.bytes} بایت`,
    `خطای پارس: ${result.errors.length}`,
  ];
  if (stats.topPaths.length) lines.push(`پرتکرارترین مسیر: ${stats.topPaths[0].path} (${stats.topPaths[0].count})`);
  return lines.join('\n');
}

module.exports = { WEB_RE, SYSLOG_RE, IPV4_RE, LEVEL_RE, MAX_LINE, parseWeb, parseSyslog, parseLine, parseLog, countBy, summarize, toCSV, report };
