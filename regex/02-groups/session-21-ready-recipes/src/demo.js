'use strict';

const {
  CASES,
  matches,
  allMatches,
  trim,
  splitCsv,
  splitLines,
  parseKeyValue,
  findQuoted,
  stripComments,
} = require('./patterns');

console.log('=== جلسهٔ ۲۱: دستورهای آماده و تله‌های حریصی ===');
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

console.log('=== تلهٔ حریصی روی تگ ===');
for (const p of [/<b>.*<\/b>/, /<b>.*?<\/b>/, /^<b>.*?<\/b>$/]) {
  const m = p.exec('<b>x</b><b>y</b>');
  console.log(`${p} → ${m ? JSON.stringify(m[0]) : 'null'}`);
}

console.log('');
console.log('=== نقطه و خط جدید ===');
console.log(`/a.*b/ روی 'a\\nb' → ${/a.*b/.test('a\nb')}`);
console.log(`/a[\\s\\S]*b/ روی 'a\\nb' → ${/a[\s\S]*b/.test('a\nb')}`);
console.log(`/^.*$/ روی 'a\\nb' → ${/^.*$/.test('a\nb')}`);
console.log(`/^.*$/m روی 'a\\nb' → ${/^.*$/m.test('a\nb')}`);

console.log('');
console.log('=== گروه تکراری فقط آخرین را نگه می‌دارد ===');
console.log(`/(\\w)+/ روی 'ab' → گروه ۱: ${JSON.stringify(/(\w)+/.exec('ab')[1])}`);

console.log('');
console.log('=== دستورهای آماده ===');
console.log(`trim('  a  ') → ${JSON.stringify(trim('  a  '))}`);
console.log(`splitCsv('a, b ,c') → ${JSON.stringify(splitCsv('a, b ,c'))}`);
console.log(`splitLines('a\\nb\\r\\nc') → ${JSON.stringify(splitLines('a\nb\r\nc'))}`);
console.log(`parseKeyValue('key = value  ') → ${JSON.stringify(parseKeyValue('key = value  '))}`);
console.log(`findQuoted('say "hi" and "bye"') → ${JSON.stringify(findQuoted('say "hi" and "bye"'))}`);
console.log(`stripComments('# top\\nkey = value  # note\\n\\nother = 2')`);
console.log(`  → ${JSON.stringify(stripComments('# top\nkey = value  # note\n\nother = 2'))}`);

console.log('');
console.log('=== $ در JS و خط جدید ===');
console.log(`/^\\d+$/ روی '123\\n' → ${/^\d+$/.test('123\n')}`);
console.log(`/^\\d+$/m روی '123\\n' → ${/^\d+$/m.test('123\n')}`);
