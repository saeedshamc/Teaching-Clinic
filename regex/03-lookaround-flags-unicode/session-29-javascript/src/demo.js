'use strict';

const {
  CASES,
  allMatches,
  numbers,
  headings,
  pairs,
  replaceA,
  doubled,
} = require('./patterns');

console.log('=== جلسهٔ ۲۹: موتور و API جاوااسکریپت ===');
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

console.log('=== exec با g حالت دارد ===');
const re = /\d+/g;
for (let i = 0; i < 3; i += 1) {
  const m = re.exec('a1 b2');
  console.log(`exec → ${JSON.stringify(m ? m[0] : null)}, lastIndex ${re.lastIndex}`);
}

console.log('');
console.log('=== match، matchAll ===');
console.log(`'a1b2'.match(/\\d+/g) → ${JSON.stringify('a1b2'.match(/\d+/g))}`);
console.log(`'a1b2'.match(/(\\d)(\\w)/g) → ${JSON.stringify('a1b2'.match(/(\d)(\w)/g))}`);
try {
  'a1'.matchAll(/\d+/);
} catch (err) {
  console.log(`'a1'.matchAll(/\\d+/) → ${err.name}: ${err.message}`);
}
console.log(`Array.from('a1b2'.matchAll(/\\d+/g)) → ${JSON.stringify(Array.from('a1b2'.matchAll(/\d+/g), (m) => m[0]))}`);

console.log('');
console.log('=== replace ===');
console.log(`'banana'.replace(/a/, '-') → ${JSON.stringify('banana'.replace(/a/, '-'))}`);
console.log(`'banana'.replace(/a/g, '-') → ${JSON.stringify('banana'.replace(/a/g, '-'))}`);
console.log(`'a1b2'.replace(/\\d/g, d => d * 2) → ${JSON.stringify('a1b2'.replace(/\d/g, (d) => d * 2))}`);
console.log(`'a1b2'.replace(/\\d/, '<$&>') → ${JSON.stringify('a1b2'.replace(/\d/, '<$&>'))}`);

console.log('');
console.log('=== split ===');
console.log(`'a1b2c'.split(/(\\d)/) → ${JSON.stringify('a1b2c'.split(/(\d)/))}`);
console.log(`'a1b2c'.split(/\\d/) → ${JSON.stringify('a1b2c'.split(/\d/))}`);

console.log('');
console.log('=== sticky ===');
const sticky = /\d+/y;
sticky.lastIndex = 1;
console.log(`lastIndex 1 → ${JSON.stringify(sticky.exec('a12b')?.[0] ?? null)}`);
sticky.lastIndex = 0;
console.log(`lastIndex 0 → ${JSON.stringify(sticky.exec('a12b')?.[0] ?? null)}`);

console.log('');
console.log('=== ابزارها ===');
console.log(`numbers('a1b22') → ${JSON.stringify(numbers('a1b22'))}`);
console.log(`allMatches('\\\\d+', 'g', 'a1b22') → ${JSON.stringify(allMatches('\\d+', 'g', 'a1b22'))}`);
console.log(`headings('# T\\ntext\\n## S') → ${JSON.stringify(headings('# T\ntext\n## S'))}`);
console.log(`pairs('a=1 x=2') → ${JSON.stringify(pairs('a=1 x=2'))}`);
console.log(`replaceA('banana') → ${JSON.stringify(replaceA('banana'))}`);
console.log(`doubled('summer a11b') → ${JSON.stringify(doubled('summer a11b'))}`);
