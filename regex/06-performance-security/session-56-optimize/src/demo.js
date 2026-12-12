'use strict';

const { PAIRS, compare, measure } = require('./optimize');

const micro = (ms) => `${(ms * 1000).toFixed(2)}µs`;

console.log('=== جلسهٔ ۵۶: بهینه‌سازی ===');
console.log('هر عدد میانگین یک اجرا از ۵۰۰۰ اجراست.');
console.log('');
for (const pair of PAIRS) {
  const row = compare(pair, 5000);
  console.log(
    `${pair.name.padEnd(22)} کند=${micro(row.slowMs).padStart(10)} سریع=${micro(row.fastMs).padStart(10)} نسبت=${String(row.speedup).padStart(7)} ${row.same ? 'یکسان' : 'متفاوت'}`,
  );
}
console.log('');
console.log('=== جست‌وجو در متن بلند ===');
const haystack = `${'x'.repeat(20000)}needle`;
console.log(`/needle/  → ${micro(measure(/needle/, haystack, 500))}`);
console.log(`/^needle/ → ${micro(measure(/^needle/, haystack, 500))}`);
console.log('');
console.log('=== نسخهٔ تنبل و نسخهٔ محدود ===');
const tags = `<a>${'x'.repeat(400)}<b>`;
console.log(`/<.*?>f>?/  → ${micro(measure(/<.*?>/g, tags, 500))}`);
console.log(`/<[^>]*>/    → ${micro(measure(/<[^>]*>/g, tags, 500))}`);
