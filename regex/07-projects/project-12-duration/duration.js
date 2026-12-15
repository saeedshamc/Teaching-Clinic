'use strict';

/** پروژهٔ ۱۲: پارس و قالب‌بندی بازهٔ زمانی. */

const UNIT_RE = /([0-9]+(?:\.[0-9]+)?)\s*(days?|d|hours?|hrs?|h|minutes?|mins?|m|seconds?|secs?|s)(?![A-Za-z])/g;
const ISO_RE = /^p(?:([0-9]+)d)?(?:t(?:([0-9]+)h)?(?:([0-9]+)m)?(?:([0-9]+)s)?)?$/;
const CLOCK_RE = /^([0-9]+):([0-9]{1,2})(?::([0-9]{1,2}))?$/;

function unitMultiplier(unit) {
  if (/^(d|day|days)$/.test(unit)) return 86400;
  if (/^(h|hr|hrs|hour|hours)$/.test(unit)) return 3600;
  if (/^(m|min|mins|minute|minutes)$/.test(unit)) return 60;
  return 1;
}

function parseDuration(input) {
  const text = String(input).trim().toLowerCase();
  if (text === '') return null;

  const iso = ISO_RE.exec(text);
  if (iso && (iso[1] || iso[2] || iso[3] || iso[4])) {
    return (
      Number(iso[1] || 0) * 86400 +
      Number(iso[2] || 0) * 3600 +
      Number(iso[3] || 0) * 60 +
      Number(iso[4] || 0)
    );
  }

  const clock = CLOCK_RE.exec(text);
  if (clock) {
    if (clock[3] !== undefined) {
      if (Number(clock[2]) > 59 || Number(clock[3]) > 59) return null;
      return Number(clock[1]) * 3600 + Number(clock[2]) * 60 + Number(clock[3]);
    }
    if (Number(clock[2]) > 59) return null;
    return Number(clock[1]) * 3600 + Number(clock[2]) * 60;
  }

  let total = 0;
  let count = 0;
  let rest = '';
  let last = 0;
  let match;
  UNIT_RE.lastIndex = 0;
  while ((match = UNIT_RE.exec(text)) !== null) {
    rest += text.slice(last, match.index);
    last = match.index + match[0].length;
    total += Number(match[1]) * unitMultiplier(match[2]);
    count += 1;
  }
  rest += text.slice(last);
  if (count === 0 || rest.replace(/[\s,]+/g, '') !== '') return null;
  return total;
}

function formatDuration(seconds) {
  const sign = seconds < 0 ? '-' : '';
  let rest = Math.round(Math.abs(Number(seconds)));
  const parts = [];
  const table = [
    ['d', 86400],
    ['h', 3600],
    ['m', 60],
    ['s', 1],
  ];
  for (const [suffix, size] of table) {
    const value = Math.floor(rest / size);
    if (value > 0) {
      parts.push(`${value}${suffix}`);
      rest -= value * size;
    }
  }
  return sign + (parts.length === 0 ? '0s' : parts.join(' '));
}

if (require.main === module) {
  const samples = ['1h 30m', '1h30m', '2 days 4 hours', '90s', '1.5h', '1:30', '1:02:03', 'PT1H30M', 'P1DT2H', '5', '1:99'];
  for (const sample of samples) {
    const seconds = parseDuration(sample);
    console.log(`${sample} → ${seconds === null ? 'null' : seconds}`);
  }
  console.log('--- format ---');
  for (const value of [0, 45, 90, 5400, 90061, 3661]) {
    console.log(`${value} → ${formatDuration(value)}`);
  }
}

module.exports = { parseDuration, formatDuration };
