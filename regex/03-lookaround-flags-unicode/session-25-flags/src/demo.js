'use strict';

const {
  CASES,
  matches,
  firstMatch,
  countNonEmptyLines,
  sameIgnoreCase,
  isSingleCodePoint,
} = require('./patterns');

console.log('=== جلسهٔ ۲۵: flagها ===');
console.log(`تعداد الگوها: ${CASES.length}`);
console.log('');

CASES.forEach((c, i) => {
  console.log(`[${i + 1}] ${c.name}`);
  console.log(`    الگو: /${c.pattern}/${c.flags}`);
  for (const text of c.positives) {
    console.log(`    ✓ ${JSON.stringify(text)} → ${matches(c, text)}`);
  }
  for (const text of c.negatives) {
    console.log(`    ✗ ${JSON.stringify(text)} → ${matches(c, text)}`);
  }
  console.log(`    نکته: ${c.note}`);
  console.log('');
});

console.log('=== i: بزرگی و کوچکی ===');
for (const [p, f, text] of [
  ['^hello$', 'i', 'HeLLo'],
  ['^hello$', '', 'HeLLo'],
]) {
  console.log(`/${p}/${f} روی ${JSON.stringify(text)} → ${JSON.stringify(firstMatch(p, f, text))}`);
}

console.log('');
console.log('=== m: لنگر در هر خط ===');
for (const flags of ['g', 'gm']) {
  console.log(`'a\\nb'.match(/^./${flags}) → ${JSON.stringify('a\nb'.match(new RegExp('^.', flags)))}`);
}

console.log('');
console.log('=== s: نقطه روی خط جدید ===');
console.log(`/^a.b$/.test("a\\nb") → ${/^a.b$/.test('a\nb')}`);
console.log(`/^a.b$/s.test("a\\nb") → ${/^a.b$/s.test('a\nb')}`);

console.log('');
console.log('=== u: یک code point ===');
console.log(`/^.$/.test("😀") → ${/^.$/.test('😀')}`);
console.log(`/^.$/u.test("😀") → ${/^.$/u.test('😀')}`);
console.log(`"😀".length → ${'😀'.length}`);
console.log(`[...'😀'].length → ${[...'😀'].length}`);

console.log('');
console.log('=== flag ناشناخته و flag تکراری ===');
try {
  new RegExp('a', 'x');
} catch (err) {
  console.log(`new RegExp('a', 'x') → ${err.name}: ${err.message}`);
}
try {
  new RegExp('a', 'gg');
} catch (err) {
  console.log(`new RegExp('a', 'gg') → ${err.name}: ${err.message}`);
}

console.log('');
console.log('=== چند flag روی هم ===');
console.log(`/^error:/im روی "OK\\nError: disk" → ${JSON.stringify(firstMatch('^error:', 'im', 'OK\nError: disk'))}`);

console.log('');
console.log('=== ابزارهای flag ===');
console.log(`countNonEmptyLines('a\\n\\nb\\n') → ${countNonEmptyLines('a\n\nb\n')}`);
console.log(`sameIgnoreCase('Hello', 'hELLo') → ${sameIgnoreCase('Hello', 'hELLo')}`);
console.log(`isSingleCodePoint('😀') → ${isSingleCodePoint('😀')}`);
console.log(`isSingleCodePoint('ab') → ${isSingleCodePoint('ab')}`);
