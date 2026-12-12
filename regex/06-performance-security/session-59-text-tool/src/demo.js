'use strict';

const { clean, entities, stats, summary, report } = require('./texttool');

const RAW = `<h2>  يك گزارشِ كوتاه </h2>
<p>سلام   دنيا ! اين متن <b>خام</b> است و از HTML امده.</p>
<p>ايميل: a@b.co و نشانی: https://a.com/x و تلفن: 09123456789 و تاريخ: 2024-01-31</p>
<p>#تست #متن و @Sara</p>


`;

console.log('=== جلسهٔ ۵۹: پاک‌سازی متن ===');
console.log('--- خام ---');
console.log(JSON.stringify(RAW));
console.log('--- پاک ---');
console.log(clean(RAW));
console.log('');
console.log(`summary → ${JSON.stringify(summary(RAW, 2))}`);
console.log('');
console.log('=== موجودیت‌ها ===');
console.log(JSON.stringify(entities(RAW)));
console.log('');
console.log('=== آمار ===');
console.log(JSON.stringify(stats(RAW)));
console.log('');
console.log('=== گزارش ===');
console.log(report(RAW));
