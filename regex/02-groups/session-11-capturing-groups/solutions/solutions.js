'use strict';

/** پاسخ تمرین‌های جلسهٔ ۱۱. */

const ISO = /^(\d{4})-(\d{2})-(\d{2})$/;

function parseDate(text) {
  const m = ISO.exec(String(text ?? '').trim());
  if (!m) return null;
  return { year: m[1], month: m[2], day: m[3] };
}

function toDmy(text) {
  return String(text ?? '').trim().replace(ISO, '$3/$2/$1');
}

function parseHostPort(text) {
  const m = /^([a-z0-9.-]+):(\d{2,5})$/.exec(String(text ?? '').trim());
  return m ? { host: m[1], port: Number(m[2]) } : null;
}

function parsePrice(text) {
  const m = /^(\d+)\.(\d{2})$/.exec(String(text ?? '').trim());
  return m ? Number(`${m[1]}.${m[2]}`) : null;
}

/**
 * گروه اختیاری دست‌نخورده undefined است؛
 * `-?` و `(\d{3})?` هر دو اختیاری‌اند تا «123» هم match شود.
 */
function optionalPart(text) {
  const m = /^(\d{3})-?(\d{3})?$/.exec(String(text ?? '').trim());
  if (!m) return null;
  return { first: m[1], second: m[2] ?? null };
}

module.exports = { ISO, parseDate, toDmy, parseHostPort, parsePrice, optionalPart };
