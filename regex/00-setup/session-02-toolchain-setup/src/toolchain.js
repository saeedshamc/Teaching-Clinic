'use strict';

/**
 * ابزارهای مشترک جلسهٔ ۲: خواندن نسخه، مقایسه و ساخت گزارش محیط.
 */

/** نسخه‌ای مثل "v24.20.0" یا "3.14.2" یا "git version 2.47.1.windows.1" را به اجزا می‌شکند. */
function parseVersion(text) {
  const numbers = String(text).match(/\d+/g) || [];
  return numbers.slice(0, 3).map(Number);
}

/** آیا نسخهٔ فعلی از حداقل لازم پایین‌تر نیست؟ */
function versionAtLeast(current, minimum) {
  const a = parseVersion(current);
  const b = parseVersion(minimum);
  const len = Math.max(a.length, b.length);
  for (let i = 0; i < len; i += 1) {
    const x = a[i] || 0;
    const y = b[i] || 0;
    if (x > y) return true;
    if (x < y) return false;
  }
  return true;
}

/**
 * گزارش خوانا از وضعیت ابزارها.
 * ورودی نمونه: { node: 'v24.20.0', python: '3.14.2', git: 'git version 2.47.1' }
 */
function buildReport(versions, minimums = { node: '18.0.0', python: '3.8.0', git: '2.30.0' }) {
  const lines = ['=== بررسی محیط ==='];
  let failed = 0;
  for (const tool of ['node', 'python', 'git']) {
    const raw = versions[tool];
    if (!raw) {
      lines.push(`${tool}: نصب نشده یا در PATH نیست ✗`);
      failed += 1;
      continue;
    }
    const ok = versionAtLeast(raw, minimums[tool]);
    if (!ok) failed += 1;
    lines.push(`${tool}: ${raw} ${ok ? '✓' : `✗ (حداقل ${minimums[tool]} لازم است)`}`);
  }
  lines.push(failed === 0 ? 'همه‌چیز آماده است.' : `${failed} مورد نیاز به رسیدگی دارد.`);
  return { text: lines.join('\n'), failed };
}

/** اولین الگویی که در این جلسه اجرا می‌کنیم. */
const FIRST_PATTERN = '\\d\\d\\d\\d-\\d\\d-\\d\\d';

module.exports = { parseVersion, versionAtLeast, buildReport, FIRST_PATTERN };
