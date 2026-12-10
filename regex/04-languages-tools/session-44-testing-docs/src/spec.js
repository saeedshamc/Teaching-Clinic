'use strict';

/** جلسهٔ ۴۴: ماتریس تست و مستندسازی. */

const CASES = [
  { name: 'عدد', pattern: '^\\d+$', positives: ['123'], negatives: ['12a', ''] },
  { name: 'واژهٔ cat', pattern: '\\bcat\\b', positives: ['a cat'], negatives: ['concat'] },
  { name: 'شمارهٔ تلفن', pattern: '^(?<area>\\d{3})-(?<num>\\d{4})$', positives: ['021-1234'], negatives: ['21-1234'] },
  { name: 'رنگ هگزا', pattern: '#[0-9a-f]{6}', positives: ['#a1b2c3'], negatives: ['#a1b2c'] },
  { name: 'تاریخ', pattern: '^\\d{4}-\\d{2}$', positives: ['2026-12'], negatives: ['2026-1'] },
];

function compile(pattern, flags = '') {
  return new RegExp(pattern, flags);
}

function matches(pattern, value, flags = '') {
  return compile(pattern, flags).test(String(value));
}

/** اجرای یک مورد و برگرداندن نتیجه‌های جدا. */
function runCase(item, flags = '') {
  const positives = item.positives.map((value) => ({ value, ok: matches(item.pattern, value, flags) }));
  const negatives = item.negatives.map((value) => ({ value, ok: !matches(item.pattern, value, flags) }));
  const failures = [
    ...positives.filter((r) => !r.ok).map((r) => `مثبت شکست: ${r.value}`),
    ...negatives.filter((r) => !r.ok).map((r) => `منفی شکست: ${r.value}`),
  ];
  return { name: item.name, pattern: item.pattern, total: positives.length + negatives.length, failures };
}

function runMatrix(cases, flags = '') {
  const results = cases.map((item) => runCase(item, flags));
  const total = results.reduce((sum, r) => sum + r.total, 0);
  const failed = results.reduce((sum, r) => sum + r.failures.length, 0);
  return { results, total, failed, passed: total - failed };
}

/** ساخت ردیف مستند برای جدول. */
function docRow(item) {
  const example = item.positives[0] ?? '';
  const negative = item.negatives[0] ?? '';
  return `| ${item.name} | \`${item.pattern}\` | \`${example}\` | \`${negative}\` |`;
}

function docTable(cases) {
  const head = ['| نیاز | الگو | مثبت | منفی |', '|---|---|---|---|'];
  return [...head, ...cases.map(docRow)].join('\n');
}

/** الگوهای قدیمی که باید بازنویسی شوند. */
function legacyPatterns() {
  return [
    { old: '[0-9]', new: '\\d', reason: 'کوتاه‌تر و روشن‌تر' },
    { old: '(a+)+', new: 'a+', reason: 'بازگشت فاجعه‌بار' },
    { old: '.*', new: '[^\\n]*', reason: 'مرز روشن' },
  ];
}

module.exports = { CASES, runCase, runMatrix, docRow, docTable, legacyPatterns };
