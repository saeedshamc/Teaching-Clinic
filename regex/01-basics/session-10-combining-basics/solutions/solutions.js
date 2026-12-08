'use strict';

/** پاسخ تمرین‌های جلسهٔ ۱۰. */

function isPostalCode(value) {
  return /^\d{5}-?\d{5}$/.test(String(value ?? '').trim());
}

function isMobile(value) {
  return /^09\d{9}$/.test(String(value ?? '').trim());
}

function isUsername(value) {
  return /^[a-zA-Z_][a-zA-Z0-9_]{2,15}$/.test(String(value ?? '').trim());
}

function isIPv4(value) {
  return /^\d{1,3}\.\d{1,3}\.\d{1,3}\.\d{1,3}$/.test(String(value ?? '').trim());
}

function isVersion(value) {
  return /^v?\d+\.\d+\.\d+$/.test(String(value ?? '').trim());
}

/**
 * چرا `^[0-2]\d:[0-5]\d$` برای 24:00 هم true است؟
 * چون `[0-2]\d` یعنی «0 تا 2» و بعد «هر رقمی»؛ پس 20 تا 29 را هم می‌گیرد.
 * بدون گروه (alternation) نمی‌توان ساعت را به 20-23 محدود کرد:
 * `^2[0-3]:[0-5]\d$ | ^[01]\d:[0-5]\d$` دو الگو لازم دارد.
 */
function isTimeWithTwoPatterns(value) {
  const text = String(value ?? '').trim();
  return /^[01]\d:[0-5]\d$/.test(text) || /^2[0-3]:[0-5]\d$/.test(text);
}

module.exports = { isPostalCode, isMobile, isUsername, isIPv4, isVersion, isTimeWithTwoPatterns };
