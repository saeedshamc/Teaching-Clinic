'use strict';

/** جلسهٔ ۴۷: تلفن و تاریخ — اعتبارسنجی شکل و مقایسه با تقویم واقعی. */

const PHONE_RE = /^\+?[1-9]\d{7,14}$/;
const IR_MOBILE_RE = /^(?:\+98|0098|0)9\d{9}$/;
const ISO_DATE_RE = /^(?<year>\d{4})-(?<month>\d{2})-(?<day>\d{2})$/;
const LOCAL_DATE_RE = /^(?<day>\d{1,2})\/(?<month>\d{1,2})\/(?<year>\d{4})$/;
const DATE_IN_TEXT = /\b\d{4}-\d{2}-\d{2}\b/g;

function text(value) {
  return String(value ?? '');
}

function normalizePhone(value) {
  let raw = text(value).trim().replace(/[\s()\-.]/g, '');
  if (raw.startsWith('00')) raw = `+${raw.slice(2)}`;
  return raw;
}

function isValidPhone(value) {
  return PHONE_RE.test(normalizePhone(value));
}

function isValidIranMobile(value) {
  return IR_MOBILE_RE.test(normalizePhone(value));
}

function iranMobileToE164(value) {
  const raw = normalizePhone(value);
  if (!IR_MOBILE_RE.test(raw)) return null;
  return `+98${raw.slice(-10)}`;
}

function parseDate(value) {
  const raw = text(value).trim();
  const m = ISO_DATE_RE.exec(raw) || LOCAL_DATE_RE.exec(raw);
  if (!m) return null;
  return { year: Number(m.groups.year), month: Number(m.groups.month), day: Number(m.groups.day) };
}

function isValidDate(value) {
  const p = parseDate(value);
  if (!p) return false;
  return p.month >= 1 && p.month <= 12 && p.day >= 1 && p.day <= 31;
}

function isRealDate(value) {
  const p = parseDate(value);
  if (!p) return false;
  const d = new Date(Date.UTC(p.year, p.month - 1, p.day));
  return d.getUTCFullYear() === p.year && d.getUTCMonth() === p.month - 1 && d.getUTCDate() === p.day;
}

function toISO(value) {
  if (!isRealDate(value)) return null;
  const p = parseDate(value);
  const pad = (n, size) => String(n).padStart(size, '0');
  return `${pad(p.year, 4)}-${pad(p.month, 2)}-${pad(p.day, 2)}`;
}

function extractDates(value) {
  return text(value).match(DATE_IN_TEXT) || [];
}

module.exports = {
  PHONE_RE,
  IR_MOBILE_RE,
  ISO_DATE_RE,
  LOCAL_DATE_RE,
  DATE_IN_TEXT,
  normalizePhone,
  isValidPhone,
  isValidIranMobile,
  iranMobileToE164,
  parseDate,
  isValidDate,
  isRealDate,
  toISO,
  extractDates,
};
