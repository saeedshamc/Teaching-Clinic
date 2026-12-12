'use strict';

/** جلسهٔ ۵۰: پارس لاگ — گروه‌های نام‌دار روی خط نیم‌ساخت‌یافته. */

const NGINX_RE = new RegExp(
  '^(?<ip>\\S+) \\S+ \\S+ \\[(?<time>[^\\]]+)\\] "(?<method>[A-Z]+) (?<path>\\S+)' +
    '(?: HTTP/(?<version>\\d\\.\\d))?" (?<status>\\d{3}) (?<bytes>\\d+|-)' +
    '(?: "(?<referer>[^"]*)" "(?<agent>[^"]*)")?\\s*$',
);
const SYSLOG_RE =
  /^(?<time>[A-Z][a-z]{2} +\d{1,2} \d{2}:\d{2}:\d{2}) (?<host>\S+) (?<program>[^:\[]+)(?:\[(?<pid>\d+)\])?: (?<message>.*)$/;
const LEVEL_RE = /\b(?<level>ERROR|WARN|INFO|DEBUG|FATAL)\b/;

function text(value) {
  return String(value ?? '');
}

function parseNginx(line) {
  const m = NGINX_RE.exec(text(line));
  if (!m) return null;
  const g = m.groups;
  return {
    ip: g.ip,
    time: g.time,
    method: g.method,
    path: g.path,
    version: g.version ?? '',
    status: Number(g.status),
    bytes: g.bytes === '-' ? 0 : Number(g.bytes),
    referer: g.referer ?? '',
    agent: g.agent ?? '',
    ok: g.status.startsWith('2') || g.status.startsWith('3'),
  };
}

function parseSyslog(line) {
  const m = SYSLOG_RE.exec(text(line));
  if (!m) return null;
  const g = m.groups;
  return {
    time: g.time.trim(),
    host: g.host,
    program: g.program.trim(),
    pid: g.pid ? Number(g.pid) : null,
    message: g.message,
    level: levelOf(g.message),
  };
}

function levelOf(value) {
  const m = LEVEL_RE.exec(text(value));
  return m ? m.groups.level : '';
}

function summarize(lines) {
  const result = { total: 0, ok: 0, clientError: 0, serverError: 0, unparsed: 0 };
  for (const line of lines) {
    result.total += 1;
    const entry = parseNginx(line);
    if (!entry) {
      result.unparsed += 1;
    } else if (entry.status < 400) {
      result.ok += 1;
    } else if (entry.status < 500) {
      result.clientError += 1;
    } else {
      result.serverError += 1;
    }
  }
  return result;
}

module.exports = { NGINX_RE, SYSLOG_RE, LEVEL_RE, parseNginx, parseSyslog, levelOf, summarize };
