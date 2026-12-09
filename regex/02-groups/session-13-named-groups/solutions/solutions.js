'use strict';

/** پاسخ تمرین‌های جلسهٔ ۱۳. */

const DATE = /^(?<year>\d{4})-(?<month>\d{2})-(?<day>\d{2})$/;
const PHONE = /^(?<phone>\d{11})(?: ext (?<ext>\d{1,4}))?$/;

function dateParts(text) {
  const m = DATE.exec(String(text ?? '').trim());
  return m ? m.groups : null;
}

function toDmy(text) {
  const parts = dateParts(text);
  if (!parts) return null;
  return `${parts.day}/${parts.month}/${parts.year}`;
}

function phoneParts(text) {
  const m = PHONE.exec(String(text ?? '').trim());
  if (!m) return null;
  return { phone: m.groups.phone, ext: m.groups.ext ?? null };
}

/**
 * گروه‌های نام‌دار به شیء ساده تبدیل می‌شوند؛
 * `groups` پروتوتایپ null دارد و کلید undefined هم در آن هست.
 */
function toPlainObject(groups) {
  const out = {};
  for (const [key, value] of Object.entries(groups)) {
    if (value !== undefined) out[key] = value;
  }
  return out;
}

module.exports = { DATE, PHONE, dateParts, toDmy, phoneParts, toPlainObject };
