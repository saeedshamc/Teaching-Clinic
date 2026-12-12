'use strict';

const base = require('../src/phone_date');

const { normalizePhone, isValidPhone, isValidDate, isRealDate, toISO, parseDate } = base;

// تاریخ پیش از تلفن سنجیده می‌شود: `2024-01-31` پس از حذف خط تیره ۸ رقم می‌شود و
// وگرنه شمارهٔ تلفن به نظر می‌رسد.
function kind(value) {
  if (isValidDate(value)) return 'date';
  if (isValidPhone(value)) return 'phone';
  return 'unknown';
}

function cleanPhones(values) {
  const out = [];
  for (const value of values) {
    const raw = normalizePhone(value);
    if (isValidPhone(raw) && !out.includes(raw)) out.push(raw);
  }
  return out;
}

function cleanDates(values) {
  const out = [];
  for (const value of values) {
    const iso = toISO(value);
    if (iso && !out.includes(iso)) out.push(iso);
  }
  return out;
}

function season(value) {
  const p = parseDate(value);
  if (!p || !isRealDate(value)) return null;
  return Math.ceil(p.month / 3);
}

module.exports = { ...base, kind, cleanPhones, cleanDates, season };
