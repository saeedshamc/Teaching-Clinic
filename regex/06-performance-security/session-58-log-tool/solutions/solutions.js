'use strict';

const base = require('../src/logtool');

const { parseLog, summarize, toCSV, report, countBy } = base;

function filterByKind(entries, kind) {
  return entries.filter((entry) => entry.kind === kind);
}

function errorRate(entries) {
  const web = filterByKind(entries, 'web');
  if (!web.length) return 0;
  const errors = web.filter((entry) => entry.status >= 400).length;
  return Number(((errors / web.length) * 100).toFixed(1));
}

function slowestByBytes(entries, limit = 3) {
  return filterByKind(entries, 'web')
    .slice()
    .sort((a, b) => b.bytes - a.bytes)
    .slice(0, limit)
    .map((entry) => ({ path: entry.path, bytes: entry.bytes }));
}

function groupByProgram(entries) {
  return countBy(filterByKind(entries, 'syslog').map((entry) => entry.program)).map(([program, count]) => ({
    program,
    count,
  }));
}

function invalidIpEntries(entries) {
  return filterByKind(entries, 'web').filter((entry) => !entry.validIp);
}

function analyze(source) {
  const result = parseLog(source);
  return {
    summary: summarize(result.entries),
    errors: result.errors,
    errorRate: errorRate(result.entries),
    slowest: slowestByBytes(result.entries),
    programs: groupByProgram(result.entries),
    invalidIps: invalidIpEntries(result.entries).map((entry) => entry.ip),
    report: report(result),
    csv: toCSV(result.entries),
  };
}

function toJSON(source) {
  const result = parseLog(source);
  return JSON.stringify({ entries: result.entries, errors: result.errors }, null, 2);
}

module.exports = { ...base, filterByKind, errorRate, slowestByBytes, groupByProgram, invalidIpEntries, analyze, toJSON };
