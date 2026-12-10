'use strict';

const {
  CASES,
  searchIndex,
  positions,
  namedGroups,
  doubleDigits,
  splitLimit,
  escapeLiteral,
} = require('./patterns');

console.log('=== جلسهٔ ۳۴: API جاوااسکریپت ===');
console.log(`تعداد الگوها: ${CASES.length}`);
console.log('');

CASES.forEach((c, i) => {
  console.log(`[${i + 1}] ${c.name}`);
  console.log(`    الگو: /${c.pattern}/${c.flags}`);
  for (const value of c.positives) {
    console.log(`    ✓ ${JSON.stringify(value)} → ${new RegExp(c.pattern, c.flags).test(value)}`);
  }
  for (const value of c.negatives) {
    console.log(`    ✗ ${JSON.stringify(value)} → ${new RegExp(c.pattern, c.flags).test(value)}`);
  }
  console.log(`    نکته: ${c.note}`);
  console.log('');
});

console.log('=== search و جایگاه ===');
console.log(`'ab12'.search(/\\d+/) → ${'ab12'.search(/\d+/)}`);
console.log(`'ab'.search(/\\d/) → ${'ab'.search(/\d/)}`);
console.log(`searchIndex('ab12', '\\\\d+') → ${JSON.stringify(searchIndex('ab12', '\\d+'))}`);

console.log('');
console.log('=== matchAll و گروه‌ها ===');
for (const m of 'ab 12 cd'.matchAll(/[A-Za-z]+/g)) {
  console.log(`  match ${JSON.stringify(m[0])} در ${m.index}`);
}
console.log(`namedGroups('021-1234') → ${JSON.stringify(namedGroups('021-1234', '^(?<area>\\d{3})-(?<num>\\d{4})$'))}`);
console.log(`positions('ab 12 cd') → ${JSON.stringify(positions('ab 12 cd', '[A-Za-z]+'))}`);

console.log('');
console.log('=== d flag: جایگاه گروه ===');
const withIndex = /(?<w>\w+)-(?<n>\d+)/d.exec('ab-12');
console.log(`indices ${JSON.stringify(withIndex.indices[0])}`);
console.log(`group w ${JSON.stringify(withIndex.indices.groups.w)}`);
console.log(`group n ${JSON.stringify(withIndex.indices.groups.n)}`);

console.log('');
console.log('=== replace و replaceAll ===');
console.log(`'a1b2'.replace(/\\d/g, d => d * 2) → ${JSON.stringify('a1b2'.replace(/\d/g, (d) => d * 2))}`);
console.log(`doubleDigits('a1b2') → ${JSON.stringify(doubleDigits('a1b2'))}`);
console.log(`'aa'.replaceAll(/a/g, 'b') → ${JSON.stringify('aa'.replaceAll(/a/g, 'b'))}`);
try {
  'aa'.replaceAll(/a/, 'b');
} catch (err) {
  console.log(`'aa'.replaceAll(/a/, 'b') → ${err.name}: ${err.message}`);
}
console.log(`'ab'.replace(/(?<x>a)/, '<$<x>>') → ${JSON.stringify('ab'.replace(/(?<x>a)/, '<$<x>>'))}`);

console.log('');
console.log('=== split و escape ===');
console.log(`splitLimit('a,b,c', 2) → ${JSON.stringify(splitLimit('a,b,c', 2))}`);
console.log(`splitLimit('a,b,c', 1) → ${JSON.stringify(splitLimit('a,b,c', 1))}`);
console.log(`RegExp.escape('a.b') → ${JSON.stringify(escapeLiteral('a.b'))}`);
console.log(`typeof RegExp.escape → ${typeof RegExp.escape}`);
