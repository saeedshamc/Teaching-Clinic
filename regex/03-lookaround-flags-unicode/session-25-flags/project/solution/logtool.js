'use strict';

/** ابزار فیلتر لاگ با flagها. */

function escapeRegExp(value) {
  return String(value ?? '').replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

function text(value) {
  return String(value ?? '');
}

/** تعداد خط‌هایی که با «سطح:» شروع می‌شوند، بی‌توجه به بزرگی و کوچکی. */
function countLevel(log, level) {
  const safe = escapeRegExp(level);
  if (safe.length === 0) return 0;
  return (text(log).match(new RegExp(`^${safe}:`, 'gim')) || []).length;
}

/** اولین خط با «سطح:» یا null. */
function firstLevelLine(log, level) {
  const safe = escapeRegExp(level);
  if (safe.length === 0) return null;
  const m = new RegExp(`^${safe}:.*$`, 'im').exec(text(log));
  return m ? m[0] : null;
}

/** جست‌وجوی متن پیام، بی‌توجه به بزرگی و کوچکی. */
function hasMessage(log, needle) {
  const value = text(needle).toLowerCase();
  if (value.length === 0) return false;
  return text(log).toLowerCase().includes(value);
}

/** اعتبارسنجی تاریخ ISO. */
function isIsoDate(value) {
  return /^\d{4}-\d{2}-\d{2}$/.test(text(value));
}

/** آیا متن دقیقاً یک code point است؟ */
function oneCodePoint(value) {
  return /^.$/u.test(text(value));
}

/** شمارش خط‌های غیرخالی. */
function countLines(log) {
  return (text(log).match(/^.+$/gm) || []).length;
}

module.exports = {
  countLevel,
  firstLevelLine,
  hasMessage,
  isIsoDate,
  oneCodePoint,
  countLines,
};
