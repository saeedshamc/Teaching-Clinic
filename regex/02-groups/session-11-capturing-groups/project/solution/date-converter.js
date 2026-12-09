'use strict';

/**
 * مبدل تاریخ با گروه‌های capturing.
 * یک الگو و سه قالب؛ گروه‌ها فقط در یک جا شماره می‌گیرند.
 */
const ISO = /^(\d{4})-(\d{2})-(\d{2})$/;

const STYLES = {
  iso: '$1-$2-$3',
  dmy: '$3/$2/$1',
  mdy: '$2/$3/$1',
};

/**
 * @param {string} iso تاریخ به شکل YYYY-MM-DD
 * @param {'iso'|'dmy'|'mdy'} style
 * @returns {string|null} null یعنی تاریخ نامعتبر است
 */
function convert(iso, style = 'iso') {
  const template = STYLES[style];
  if (!template) throw new Error(`قالب «${style}» شناخته نشده است`);

  const text = String(iso ?? '').trim();
  if (!ISO.test(text)) return null;
  return text.replace(ISO, template);
}

/**
 * @param {Record<string, string>} items
 * @param {'iso'|'dmy'|'mdy'} style
 * @returns {{ok: boolean, converted: Record<string,string>, errors: Record<string,string>, succeeded: number, failed: number}}
 */
function convertAll(items, style = 'iso') {
  const converted = {};
  const errors = {};

  for (const [key, value] of Object.entries(items)) {
    const result = convert(value, style);
    if (result === null) {
      errors[key] = `تاریخ نامعتبر: ${String(value)}`;
    } else {
      converted[key] = result;
    }
  }

  const succeeded = Object.keys(converted).length;
  const failed = Object.keys(errors).length;
  return { ok: failed === 0, converted, errors, succeeded, failed };
}

module.exports = { ISO, STYLES, convert, convertAll };

if (require.main === module) {
  console.log('=== مبدل تاریخ ===');
  console.log(
    `2024-07-15 → iso: ${convert('2024-07-15', 'iso')} | dmy: ${convert('2024-07-15', 'dmy')} | mdy: ${convert('2024-07-15', 'mdy')}`,
  );

  console.log('=== پردازش گروهی ===');
  const report = convertAll({ a: '2024-07-15', b: '2024-7-15' }, 'dmy');
  console.log(JSON.stringify(report));

  console.log('=== قالب ناشناخته ===');
  try {
    convert('2024-07-15', 'ymd');
  } catch (error) {
    console.log(`خطا: ${error.message}`);
  }
}
