'use strict';

const base = require('../src/log_parse');

const { parseNginx, parseSyslog, summarize } = base;

function parseAny(line) {
  const web = parseNginx(line);
  if (web) return { kind: 'web', entry: web };
  const sys = parseSyslog(line);
  if (sys) return { kind: 'syslog', entry: sys };
  return null;
}

function statusClass(status) {
  return `${Math.floor(status / 100)}xx`;
}

function topPaths(entries, limit = 3) {
  const counts = new Map();
  for (const entry of entries) {
    if (!entry || !entry.path) continue;
    counts.set(entry.path, (counts.get(entry.path) || 0) + 1);
  }
  return [...counts.entries()]
    .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))
    .slice(0, limit)
    .map(([path, count]) => ({ path, count }));
}

function errorRate(lines) {
  const stats = summarize(lines);
  const parsed = stats.total - stats.unparsed;
  if (!parsed) return 0;
  return Number((((stats.clientError + stats.serverError) / parsed) * 100).toFixed(1));
}

module.exports = { ...base, parseAny, statusClass, topPaths, errorRate };
