'use strict';

const { CASES, measure, curve, risk } = require('./catastrophic');

console.log('=== جلسهٔ ۵۴: backtracking فاجعه‌بار ===');
const sizes = [16, 20, 22, 24, 26];
for (const [name, pattern] of [
  ['nested', CASES.nested],
  ['alternation', CASES.alternation],
  ['safeNested', CASES.safeNested],
]) {
  const points = curve(pattern, (n) => `${'a'.repeat(n)}b`, sizes);
  console.log(`${name.padEnd(12)} ${points.map((p) => `n=${p.size}:${p.ms}ms`).join(' ')}`);
}
console.log('');
console.log('=== همان کار با نسخهٔ امن ===');
const spaces = 'a '.repeat(10) + '!';
console.log(`^(\\s+\\S+)+$ → ${measure(CASES.spaces, spaces).toFixed(3)}ms`);
console.log(`^\\S+(?:\\s+\\S+)*$ → ${measure(CASES.safeSpaces, spaces).toFixed(3)}ms`);
console.log('');
console.log('=== تحلیل ایستا ===');
for (const source of ['^(a+)+$', '^(a|aa)+$', 'a.*b.*c', '^a+$', '^(?:\\w+\\s?)+$']) {
  const result = risk(source);
  console.log(`${source.padEnd(20)} risky=${String(result.risky).padEnd(5)} ${JSON.stringify(result.reasons)}`);
}
