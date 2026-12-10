'use strict';

const { CASES, isDigits, isIdentifier, isPet, isRange, stripDigits } = require('./patterns');

console.log('=== جلسهٔ ۳۳: POSIX BRE و ERE ===');
console.log(`تعداد الگوها: ${CASES.length}`);
console.log('');

CASES.forEach((c, i) => {
  console.log(`[${i + 1}] ${c.name}`);
  console.log(`    الگو: /${c.pattern}/`);
  for (const value of c.positives) {
    console.log(`    ✓ ${JSON.stringify(value)} → ${new RegExp(c.pattern, c.flags || '').test(value)}`);
  }
  for (const value of c.negatives) {
    console.log(`    ✗ ${JSON.stringify(value)} → ${new RegExp(c.pattern, c.flags || '').test(value)}`);
  }
  console.log(`    نکته: ${c.note}`);
  console.log('');
});

console.log('=== ابزارها ===');
console.log(`isDigits('0123') → ${isDigits('0123')}`);
console.log(`isIdentifier('_x1') → ${isIdentifier('_x1')}`);
console.log(`isPet('dog') → ${isPet('dog')}`);
console.log(`isRange('1234') → ${isRange('1234')}`);
console.log(`stripDigits('a1b22') → ${JSON.stringify(stripDigits('a1b22'))}`);

console.log('');
console.log('=== ERE در برابر BRE ===');
console.log('ERE: grep -E "^(cat|dog)$"');
console.log('BRE: grep "^\\\\(cat\\\\|dog\\\\)$"');
console.log('ERE: {2,4}  BRE: \\\\{2,4\\\\}');
