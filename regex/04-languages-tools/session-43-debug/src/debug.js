'use strict';

/** جلسهٔ ۴۳: دیباگ regex. */

/** خطای کامپایل یا null. */
function compileError(pattern, flags = '') {
  try {
    new RegExp(pattern, flags);
    return null;
  } catch (err) {
    return err.name;
  }
}

/** زمان اجرای یک تابع بر حسب میلی‌ثانیه. */
function measure(fn) {
  const start = process.hrtime.bigint();
  fn();
  const end = process.hrtime.bigint();
  return Number(end - start) / 1e6;
}

/** آیا الگو ریسک بازگشت فاجعه‌بار دارد؟ */
function riskScore(pattern) {
  const src = String(pattern ?? '');
  let score = 0;
  if (/\([^)]*[+*]\)[+*]/.test(src)) score += 2;
  if (/\(\.\*\)[+*]/.test(src)) score += 2;
  if (/\[[^\]]*\][+*][+*]/.test(src)) score += 1;
  if (/\([^)]*\|[^)]*\)[+*]/.test(src)) score += 1;
  return score;
}

/** نسخهٔ خطی همان بررسی برای مقایسه. */
function linearCheck(value) {
  return /^a+$/.test(String(value ?? ''));
}

/** نسخهٔ پرخطر برای مقایسه. */
function riskyCheck(value) {
  return /^(a+)+$/.test(String(value ?? ''));
}

/** گزارش ساختار الگو برای دیباگ. */
function diagnose(pattern) {
  const error = compileError(pattern);
  return {
    pattern,
    error,
    flatten: /\([^)]*[+*]\)[+*]/.test(String(pattern ?? '')),
    alternatives: pattern.includes('|'),
    anchors: /^\^|\$$/.test(String(pattern ?? '')),
    risk: riskScore(pattern),
  };
}

module.exports = { compileError, measure, riskScore, linearCheck, riskyCheck, diagnose };
