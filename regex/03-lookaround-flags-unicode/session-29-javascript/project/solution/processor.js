'use strict';

/** پردازشگر متن با API جاوااسکریپت. */

function text(value) {
  return String(value ?? '');
}

function escapeRegExp(value) {
  return String(value ?? '').replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

/** همهٔ عددها. */
function numbers(value) {
  return text(value).match(/\d+/g) || [];
}

/** تعداد تطابق‌ها با الگوی رشته‌ای. */
function count(value, pattern) {
  return (text(value).match(new RegExp(pattern, 'g')) || []).length;
}

/** سرخط‌های مارک‌داون. */
function titles(markdown) {
  return Array.from(text(markdown).matchAll(/^[ \t]*#+[ \t]*(.+)$/gm), (m) => m[1]);
}

/** جایگزینی همه، با escape. */
function replaceAll(value, needle, replacement) {
  const raw = text(needle);
  if (!raw) return text(value);
  return text(value).replace(new RegExp(escapeRegExp(raw), 'g'), () => replacement);
}

/** فاصله‌های اضافی به یک فاصله. */
function collapse(value) {
  return text(value).replace(/\s+/g, ' ').trim();
}

/** پوشاندن رقم‌ها. */
function maskDigits(value) {
  return text(value).replace(/\d/g, '#');
}

/** شماره‌های خط با شمارهٔ عددی. */
function numberLines(value) {
  return text(value)
    .split('\n')
    .map((line, i) => `${i + 1}: ${line}`)
    .join('\n');
}

module.exports = { numbers, count, titles, replaceAll, collapse, maskDigits, numberLines };
