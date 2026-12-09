'use strict';

/**
 * پرکردن placeholderهای {{name}} با تنبل.
 * `.+?` تا اولین `}}` می‌رود؛ `.+` تا آخرین.
 */
const PLACEHOLDER = /\{\{(.+?)\}\}/g;
const GREEDY = /\{\{(.+)\}\}/;

function findPlaceholders(text) {
  return [...String(text ?? '').matchAll(PLACEHOLDER)].map((m) => m[1].trim());
}

/**
 * @returns {{text: string, missing: string[], replaced: number}}
 */
function fill(text, values) {
  const missing = [];
  let replaced = 0;

  const output = String(text ?? '').replace(PLACEHOLDER, (whole, rawKey) => {
    const key = rawKey.trim();
    if (!Object.prototype.hasOwnProperty.call(values, key)) {
      if (!missing.includes(key)) missing.push(key);
      return whole;
    }
    replaced += 1;
    return String(values[key]);
  });

  return { text: output, missing, replaced };
}

module.exports = { PLACEHOLDER, GREEDY, findPlaceholders, fill };

if (require.main === module) {
  const template = 'سلام {{name}}، سفارش {{id}} آماده است';

  console.log('=== پیدا کردن placeholderها ===');
  console.log(`${JSON.stringify(template)} → ${JSON.stringify(findPlaceholders(template))}`);

  console.log('=== جایگزینی ===');
  const filled = fill(template, { name: 'علی', id: 1024 });
  console.log(`${JSON.stringify(template)} → ${JSON.stringify(filled.text)}`);

  console.log('=== کلید ناموجود ===');
  console.log(JSON.stringify(fill('سلام {{name}}', {})));

  console.log('=== تله: حریص ===');
  const two = '{{a}} و {{b}}';
  console.log(
    `${JSON.stringify(two)} با \\{\\{(.+)\\}\\} → کل رشته یک placeholder: ${JSON.stringify(GREEDY.exec(two)[1])}`,
  );
}
