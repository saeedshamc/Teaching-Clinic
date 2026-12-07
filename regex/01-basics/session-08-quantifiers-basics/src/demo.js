'use strict';

const { CASES, matches, matchInfo } = require('./patterns');

console.log('=== جلسهٔ ۸: کمیت‌سنج‌های پایه ===');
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

console.log('=== حریص بودن (greedy) ===');
for (const [pattern, text] of [
  ['a{2,3}', 'aaaa'],
  ['a+', 'aaa'],
  ['<.+>', '<b>bold</b>'],
  ['\\d{2,4}', '1234567'],
]) {
  console.log(`${pattern} روی ${JSON.stringify(text)} → ${JSON.stringify(matchInfo(pattern, text))}`);
}

console.log('');
console.log('=== سه تلهٔ رایج ===');
console.log(`/^a*$/ روی "" → ${/^a*$/.test('')}   ← ستاره رشتهٔ خالی را قبول می‌کند`);
console.log(`new RegExp('a{3,2}') → ${(() => { try { new RegExp('a{3,2}'); return 'ساخته شد'; } catch (e) { return e.name; } })()}`);
console.log(`/^a{,3}$/ روی "aaa" → ${/^a{,3}$/.test('aaa')}   ← در JS متن ثابت است`);
