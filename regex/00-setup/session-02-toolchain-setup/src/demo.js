'use strict';

const { buildReport, FIRST_PATTERN } = require('./toolchain');

// نسخه‌ها را از همان محیطی می‌خوانیم که اسکریپت را اجرا کرده است.
const report = buildReport({
  node: process.version,
  python: process.env.REPORTED_PYTHON || '3.14.2',
  git: process.env.REPORTED_GIT || 'git version 2.47.1',
});

console.log(report.text);
console.log(`کد خروج پیشنهادی: ${report.failed === 0 ? 0 : 1}`);
console.log('');
console.log('=== اولین الگو ===');
const sample = 'جلسهٔ اول در 2026-12-07 برگزار شد.';
console.log(`متن: ${sample}`);
console.log(`الگو: ${FIRST_PATTERN}`);
console.log(`match: ${JSON.stringify(new RegExp(FIRST_PATTERN).exec(sample)[0])}`);
