'use strict';

const { CASES, matches, firstMatch } = require('./patterns');

console.log('=== جلسهٔ ۱۶: تله‌های alternation ===');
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

console.log('=== کوتاه‌ترین شاخهٔ موفق برنده است ===');
for (const [pattern, text] of [
  [/\d+|\d+\.\d+/, '3.14'],
  [/\d+\.\d+|\d+/, '3.14'],
  [/1|10/, '10'],
]) {
  console.log(`${pattern.source} روی ${JSON.stringify(text)} → ${JSON.stringify(pattern.exec(text)[0])}`);
}

console.log('');
console.log('=== جایگزینی: بقیهٔ متن دست‌نخورده می‌ماند ===');
for (const [pattern, text] of [
  [/\d+|\d+\.\d+/, '3.14'],
  [/1|10/, '10'],
]) {
  console.log(`${JSON.stringify(text)} با ${pattern.source} → ${JSON.stringify(text.replace(pattern, 'X'))}`);
}

console.log('');
console.log('=== مرز واژه: بیرون یا داخل شاخه ===');
for (const pattern of [/\b(?:cat|dog)\b/, /\bcat|dog\b/]) {
  for (const text of ['hotdog', 'catalog', 'a dog']) {
    console.log(`${pattern.source} روی ${JSON.stringify(text)} → ${pattern.test(text)}`);
  }
}

console.log('');
console.log('=== لنگر، backtracking را مجبور می‌کند ===');
for (const text of ['3.14', '42', '3.']) {
  console.log(`^(?:\\d+|\\d+\\.\\d+)$ روی ${JSON.stringify(text)} → ${/^(?:\d+|\d+\.\d+)$/.test(text)}`);
}

console.log('');
console.log('=== * رشتهٔ خالی را قبول می‌کند ===');
for (const pattern of [/^(?:a|b)+$/, /^(?:a|b)*$/]) {
  console.log(`${pattern.source} روی "" → ${pattern.test('')}`);
}

console.log('');
console.log('=== گروه شاخه ===');
console.log(`بدون گروه: ${JSON.stringify(firstMatch(CASES[2], 'a dog.').slice(1))}`);
console.log(`با گروه: ${JSON.stringify(/\b(cat|dog)\b/.exec('a dog.').slice(1))}`);
