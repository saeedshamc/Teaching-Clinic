'use strict';

/** پروژهٔ ۱۱: نرمال‌سازی رقم فارسی/عربی و تاریخ به قالب ISO. */

const PERSIAN_ZERO = 0x06f0;
const ARABIC_ZERO = 0x0660;

const MONTHS = {
  jan: 1, january: 1,
  feb: 2, february: 2,
  mar: 3, march: 3,
  apr: 4, april: 4,
  may: 5,
  jun: 6, june: 6,
  jul: 7, july: 7,
  aug: 8, august: 8,
  sep: 9, sept: 9, september: 9,
  oct: 10, october: 10,
  nov: 11, november: 11,
  dec: 12, december: 12,
};

const DIGITS = /[\u06F0-\u06F9\u0660-\u0669]/g;

function normalizeDigits(text) {
  return String(text).replace(DIGITS, (ch) => {
    const code = ch.charCodeAt(0);
    return String(code >= PERSIAN_ZERO ? code - PERSIAN_ZERO : code - ARABIC_ZERO);
  });
}

function pad2(value) {
  return String(value).padStart(2, '0');
}

function build(year, month, day) {
  if (!(year >= 1000 && year <= 9999 && month >= 1 && month <= 12 && day >= 1 && day <= 31)) return null;
  const date = new Date(Date.UTC(year, month - 1, day));
  if (date.getUTCFullYear() !== year || date.getUTCMonth() !== month - 1 || date.getUTCDate() !== day) return null;
  return `${year}-${pad2(month)}-${pad2(day)}`;
}

function normalizeDate(text) {
  const clean = normalizeDigits(String(text).trim());
  let match;

  match = /^(\d{4})[\/.\-](\d{1,2})[\/.\-](\d{1,2})$/.exec(clean);
  if (match) return build(Number(match[1]), Number(match[2]), Number(match[3]));

  match = /^(\d{1,2})\s+([A-Za-z]{3,9})\.?,?\s+(\d{4})$/.exec(clean);
  if (match) {
    const month = MONTHS[match[2].toLowerCase()];
    return month ? build(Number(match[3]), month, Number(match[1])) : null;
  }

  match = /^([A-Za-z]{3,9})\.?\s+(\d{1,2}),?\s+(\d{4})$/.exec(clean);
  if (match) {
    const month = MONTHS[match[1].toLowerCase()];
    return month ? build(Number(match[3]), month, Number(match[2])) : null;
  }

  match = /^(\d{4})(\d{2})(\d{2})$/.exec(clean);
  if (match) return build(Number(match[1]), Number(match[2]), Number(match[3]));

  return null;
}

if (require.main === module) {
  const samples = [
    '۱۴۰۳/۰۲/۱۵',
    '٢٠٢٤-٥-٣',
    '2024.7.9',
    '5 May 2024',
    'May 5, 2024',
    'Sept 1, 2024',
    '20240229',
    '2023-02-29',
    '31 Apr 2024',
    'hello',
  ];
  for (const sample of samples) {
    const iso = normalizeDate(sample);
    console.log(`${sample} → ${iso === null ? 'null' : iso}`);
  }
}

module.exports = { normalizeDigits, normalizeDate };
