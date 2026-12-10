'use strict';

/** تجزیه‌گر تنظیمات با قابلیت‌های سبک PCRE. */

function text(value) {
  return String(value ?? '');
}

function escapeRegExp(value) {
  return String(value ?? '').replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

/** key = value با گروه‌های نام‌دار. */
function parseAssignment(value) {
  const m = /^(?<key>\w+)\s*=\s*(?<value>.+)$/.exec(text(value));
  return m ? { key: m.groups.key, value: m.groups.value } : null;
}

/** نقل‌قول باز و بستهٔ یکسان. */
function isQuoted(value) {
  return /^(?<q>['"]).*\k<q>$/.test(text(value));
}

/** تکرار یک واحد با گروه غیرگرفتن. */
function isRepeatedUnits(value, unit) {
  const safe = escapeRegExp(unit);
  if (safe.length === 0) return false;
  return new RegExp(`^(?:${safe})+$`).test(text(value));
}

/** واژهٔ تکراری پشت سر هم. */
function duplicatedWord(value) {
  const m = /^(\w+)\s\1$/.exec(text(value));
  return m ? m[1] : null;
}

/** نسخهٔ major.minor با گروه‌های نام‌دار. */
function parseVersion(value) {
  const m = /^(?<major>\d+)\.(?<minor>\d+)$/.exec(text(value));
  return m ? { major: m.groups.major, minor: m.groups.minor } : null;
}

/** مقدار را بی‌توجه به بزرگی و کوچکی مقایسه کن. */
function sameKey(a, b) {
  return new RegExp(`^(?i:${escapeRegExp(a)})$`).test(text(b));
}

module.exports = {
  parseAssignment,
  isQuoted,
  isRepeatedUnits,
  duplicatedWord,
  parseVersion,
  sameKey,
};
