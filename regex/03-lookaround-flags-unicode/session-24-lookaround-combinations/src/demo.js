'use strict';

const {
  CASES,
  matches,
  firstMatch,
  overlappingPairs,
  separateUnits,
  splitAtBorder,
} = require('./patterns');

console.log('=== جلسهٔ ۲۴: ترکیب lookaround ===');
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

console.log('=== دو طرف، یک تطابق ===');
for (const [p, text] of [
  ['(?<=\\$)\\d+(?=\\.\\d{2})', '$12.50'],
  ['(?<!\\d)\\d{3}(?!\\d)', '1234 567'],
  ['(?<=\\d)(?=[A-Za-z])', '10px'],
]) {
  console.log(`${p} روی ${JSON.stringify(text)} → ${JSON.stringify(firstMatch(p, text))}`);
}

console.log('');
console.log('=== تطابق هم‌پوشان با lookahead ===');
for (const text of ['abcd', 'ab', 'a']) {
  console.log(`${JSON.stringify(text)} → ${JSON.stringify(overlappingPairs(text))}`);
}
console.log(`'aaaa'.match(/(?=(\\w\\w))/g) → ${JSON.stringify('aaaa'.match(/(?=(\w\w))/g))}`);

console.log('');
console.log('=== درج و برش در مرز رقم و حرف ===');
console.log(`separateUnits('10px 20em') → ${JSON.stringify(separateUnits('10px 20em'))}`);
console.log(`splitAtBorder('10px') → ${JSON.stringify(splitAtBorder('10px'))}`);
console.log(`splitAtBorder('px10') → ${JSON.stringify(splitAtBorder('px10'))}`);

console.log('');
console.log('=== واژهٔ آخر ===');
for (const text of ['ab cd', 'ab cd ', 'ab']) {
  console.log(`${JSON.stringify(text)} → ${JSON.stringify(firstMatch('(?<=\\s)\\S+(?=$)', text))}`);
}

console.log('');
console.log('=== سه شرط روی هم ===');
const heavy = /^(?=[^@]+@[^@]+$)(?=.*[A-Z])(?=.*\d).{8,}$/;
for (const text of ['Abc12345x@mail.com', 'abc12345x@mail.com', 'Abc12345x']) {
  console.log(`${JSON.stringify(text)} → ${heavy.test(text)}`);
}
