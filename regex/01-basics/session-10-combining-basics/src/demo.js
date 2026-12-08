'use strict';

const { CASES, matches } = require('./patterns');

console.log('=== جلسهٔ ۱۰: ترکیب مبانی ===');
console.log(`تعداد الگوها: ${CASES.length}`);
console.log('');

CASES.forEach((c, i) => {
  console.log(`[${i + 1}] ${c.name}`);
  console.log(`    الگو: ${c.pattern}`);
  for (const text of c.positives) {
    console.log(`    ✓ ${JSON.stringify(text)} → ${matches(c, text)}`);
  }
  for (const text of c.negatives) {
    console.log(`    ✗ ${JSON.stringify(text)} → ${matches(c, text)}`);
  }
  console.log(`    نکته: ${c.note}`);
  console.log('');
});

console.log('=== لنگرها کار را تمام می‌کنند ===');
const mobile = new RegExp(CASES[1].pattern);
for (const text of ['09121234567', 'شماره: 09121234567', '09121234567 (داخلی ۳)']) {
  const anchored = mobile.test(text);
  const loose = /\d{11}/.test(text);
  console.log(`"${text}" → لنگر‌دار: ${anchored} | بدون لنگر: ${loose}`);
}

console.log('');
console.log('=== محدودیت‌های شناخته‌شده (باگ نیست، تصمیم طراحی است) ===');
const looseCases = [
  ['IPv4 ساده', CASES[3].pattern, '999.999.999.999'],
  ['پلاک ساده', CASES[5].pattern, '99Z999-99'],
];
for (const [name, pattern, text] of looseCases) {
  console.log(`${name} با "${text}": ${new RegExp(pattern).test(text)}`);
}

console.log('');
console.log('=== ترتیب بررسی فیلدها در فرم ===');
const { validateForm } = require('../project/solution/form-validator');
const report = validateForm({
  mobile: '091212345',
  postcode: '12345-67890',
  username: 'ok',
  plate: '12A345-67',
});
console.log(JSON.stringify(report, null, 2));
