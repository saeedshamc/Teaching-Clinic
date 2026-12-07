'use strict';

/** قاعده‌های پیش‌فرض پروژه؛ فقط از ابزارهای جلسهٔ ۱ استفاده می‌کنند. */
const RULES = [
  { label: 'تاریخ میلادی', source: '\\d\\d\\d\\d-\\d\\d-\\d\\d', flags: 'g' },
  { label: 'خط ERROR', source: '^ERROR', flags: 'gm' },
  { label: 'کد محصول', source: 'PRD-\\d\\d\\d', flags: 'g' },
];

/**
 * متن را با قاعده‌ها بررسی می‌کند.
 * @returns {Array<{label:string,count:number,firstIndex:number,sample:string|null}>}
 */
function inspect(text, rules = RULES) {
  return rules.map((rule) => {
    const re = new RegExp(rule.source, rule.flags);
    const found = [...text.matchAll(re)];
    const first = found.length > 0 ? found[0] : null;
    return {
      label: rule.label,
      count: found.length,
      firstIndex: first ? first.index : -1,
      sample: first ? first[0].slice(0, 30) : null,
    };
  });
}

/** گزارش خوانا از نتیجهٔ inspect می‌سازد. */
function formatReport(text, results) {
  const lines = text.split('\n');
  const out = [];
  out.push('=== گزارش بازرس متن ===');
  out.push(`متن: ${text.length} نویسه، ${lines.length} خط`);
  results.forEach((r, i) => {
    if (r.count === 0) {
      out.push(`[${i + 1}] ${r.label} | بدون match`);
      return;
    }
    out.push(
      `[${i + 1}] ${r.label} | ${r.count} match | اولین موقعیت: ${r.firstIndex} | نمونه: ${JSON.stringify(r.sample)}`,
    );
  });
  return out.join('\n');
}

module.exports = { RULES, inspect, formatReport };

if (require.main === module) {
  const fs = require('node:fs');
  const path = require('node:path');
  const text = fs.readFileSync(path.join(__dirname, 'sample.txt'), 'utf8');
  console.log(formatReport(text, inspect(text)));
}
