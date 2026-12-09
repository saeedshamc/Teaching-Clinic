'use strict';

/** پاسخ تمرین‌های جلسهٔ ۱۲. */

const DURATION = /^(?:(\d+)h)?(?:(\d+)m)?(?:(\d+)s)?$/;

function shapeOnlyDate(text) {
  return /^\d{4}(?:-\d{2}){2}$/.test(String(text ?? '').trim());
}

function parseDuration(text) {
  const raw = String(text ?? '').trim();
  if (raw === '') return null;

  const m = DURATION.exec(raw);
  if (!m) return null;

  return {
    hours: Number(m[1] ?? 0),
    minutes: Number(m[2] ?? 0),
    seconds: Number(m[3] ?? 0),
  };
}

function formatDuration({ hours = 0, minutes = 0, seconds = 0 }) {
  let out = '';
  if (hours) out += `${hours}h`;
  if (minutes) out += `${minutes}m`;
  if (seconds || out === '') out += `${seconds}s`;
  return out;
}

module.exports = { DURATION, shapeOnlyDate, parseDuration, formatDuration };
