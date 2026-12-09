'use strict';

const { CASES, matches, firstMatch } = require('./patterns');

console.log('=== جلسهٔ ۱۷: حریص و تنبل ===');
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

console.log('=== تگ: حریص در برابر تنبل ===');
const tags = '<b>a</b><b>b</b>';
for (const pattern of [/<b>.*<\/b>/, /<b>.*?<\/b>/]) {
  console.log(`${pattern.source} → ${JSON.stringify(pattern.exec(tags)[0])}`);
}

console.log('');
console.log('=== نقل‌قول ===');
const quotes = '"a" and "b"';
for (const pattern of [/".*"/, /".*?"/]) {
  console.log(`${pattern.source} → ${JSON.stringify(pattern.exec(quotes)[0])}`);
}

console.log('');
console.log('=== تنبل با لنگر مجبور می‌شود ===');
for (const pattern of [/^\d+?$/, /\d+?/]) {
  console.log(`${pattern.source} روی "12345" → ${JSON.stringify(pattern.exec('12345')[0])}`);
}

console.log('');
console.log('=== بازهٔ تنبل ===');
for (const pattern of [/a{2,4}?/, /a{2,4}/]) {
  console.log(`${pattern.source} روی "aaaaa" → ${JSON.stringify(pattern.exec('aaaaa')[0])}`);
}

console.log('');
console.log('=== تنبل در انتهای الگو ===');
for (const pattern of [/x.*?/, /x.*/]) {
  console.log(`${pattern.source} روی "xabc" → ${JSON.stringify(pattern.exec('xabc')[0])}`);
}

console.log('');
console.log('=== همهٔ تگ‌ها با matchAll ===');
const all = [...tags.matchAll(/<b>(.*?)<\/b>/g)].map((m) => m[1]);
console.log(JSON.stringify(all));

console.log('');
console.log('=== گروه تنبل ===');
console.log(`بدون گروه: ${JSON.stringify(firstMatch(CASES[1], '<b>a</b>').slice(1))}`);
console.log(`با گروه: ${JSON.stringify(/<b>(.*?)<\/b>/.exec('<b>a</b>').slice(1))}`);
