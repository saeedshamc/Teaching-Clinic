'use strict';

const { CASES, matches } = require('./patterns');

function line(label) {
  console.log(label);
}

line('=== جلسهٔ ۱: Regex چیست؟ ===');
line(`تعداد الگوها: ${CASES.length}`);
line('');

CASES.forEach((c, i) => {
  const flags = c.flags ? ` (flags: ${c.flags})` : '';
  line(`[${i + 1}] ${c.name}`);
  line(`    الگو: ${c.pattern}${flags}`);
  for (const text of c.positives) {
    line(`    ✓ ${JSON.stringify(text)} → ${matches(c, text)}`);
  }
  for (const text of c.negatives) {
    line(`    ✗ ${JSON.stringify(text)} → ${matches(c, text)}`);
  }
  line(`    نکته: ${c.note}`);
  line('');
});

// مقایسهٔ جستجوی ساده با regex
const text = '1+1=2 و 111=111';
const plain = '1+1';
line('=== جستجوی ساده در برابر regex ===');
line(`متن: ${JSON.stringify(text)}`);
line(`indexOf(${JSON.stringify(plain)}) = ${text.indexOf(plain)}`);
line(`الگوی بدون escape /1+1/ اولین match: ${JSON.stringify(new RegExp(plain).exec(text)[0])}`);
line(`الگوی escape شده /1\\+1/ اولین match: ${JSON.stringify(new RegExp('1\\+1').exec(text)[0])}`);
line('');

// ساخت الگو از رشته
const datePattern = '\\d\\d\\d\\d-\\d\\d-\\d\\d';
line('=== ساخت RegExp از رشته ===');
line(`new RegExp(${JSON.stringify(datePattern)}).test("2026-12-07") = ${new RegExp(datePattern).test('2026-12-07')}`);
line(`new RegExp(${JSON.stringify(datePattern)}).test("2026/12/07") = ${new RegExp(datePattern).test('2026/12/07')}`);
