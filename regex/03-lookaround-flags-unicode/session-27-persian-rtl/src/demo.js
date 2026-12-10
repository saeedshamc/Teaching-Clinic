'use strict';

const {
  CASES,
  hasZwnj,
  stripDiacritics,
  removeBidiMarks,
  countWords,
  hasTatweel,
} = require('./patterns');

console.log('=== جلسهٔ ۲۷: متن فارسی/عربی و RTL ===');
console.log(`تعداد الگوها: ${CASES.length}`);
console.log('');

CASES.forEach((c, i) => {
  console.log(`[${i + 1}] ${c.name}`);
  console.log(`    الگو: ${JSON.stringify(c.pattern)}`);
  for (const text of c.positives) {
    console.log(`    ✓ ${JSON.stringify(text)} → ${new RegExp(c.pattern, c.flags).test(text)}`);
  }
  for (const text of c.negatives) {
    console.log(`    ✗ ${JSON.stringify(text)} → ${new RegExp(c.pattern, c.flags).test(text)}`);
  }
  console.log(`    نکته: ${c.note}`);
  console.log('');
});

console.log('=== نیم‌فاصله ===');
for (const text of ['می\u200cخواهم', 'می خواهم']) {
  console.log(`${JSON.stringify(text)} → length ${text.length}, words ${countWords(text)}, zwnj ${hasZwnj(text)}`);
}
console.log(`JSON نیم‌فاصله → ${JSON.stringify('می\u200cخواهم')}`);
console.log(`replace(/\\u200c/g, '') → ${JSON.stringify('می\u200cخواهم'.replace(/\u200c/g, ''))}`);

console.log('');
console.log('=== اعراب ===');
for (const text of ['مُحَمَّد', 'محمد']) {
  console.log(`${JSON.stringify(text)} → length ${text.length}, without ${JSON.stringify(stripDiacritics(text))}`);
}

console.log('');
console.log('=== نشانه‌های جهت ===');
for (const text of ['\u200Fمتن', '\u202Bمتن', 'متن']) {
  console.log(`${JSON.stringify(text)} → ${JSON.stringify(removeBidiMarks(text))}`);
}

console.log('');
console.log('=== کشیده ===');
for (const text of ['ســـلام', 'سلام']) {
  console.log(`${JSON.stringify(text)} → tatweel ${hasTatweel(text)}, without ${JSON.stringify(text.replace(/\u0640/g, ''))}`);
}

console.log('');
console.log('=== ارقام ===');
console.log(`/^[۰-۹]+$/.test('۱۲۳') → ${/^[۰-۹]+$/.test('۱۲۳')}`);
console.log(`/^[۰-۹]+$/.test('123') → ${/^[۰-۹]+$/.test('123')}`);
