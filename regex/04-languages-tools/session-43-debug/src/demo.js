'use strict';

const { compileError, measure, riskScore, linearCheck, riskyCheck, diagnose } = require('./debug');

console.log('=== جلسهٔ ۴۳: دیباگ regex ===');
console.log(`compileError('a+') → ${compileError('a+')}`);
console.log(`compileError('a(') → ${compileError('a(')}`);
console.log(`compileError('*a') → ${compileError('*a')}`);
console.log(`compileError('a', 'q') → ${compileError('a', 'q')}`);
console.log('');

console.log('=== زمان روی ورودی بد ===');
for (const n of [16, 18, 20, 22]) {
  const value = 'a'.repeat(n) + 'b';
  const risky = measure(() => riskyCheck(value));
  const linear = measure(() => linearCheck(value));
  console.log(`n=${n}  ^(a+)+$ → ${risky.toFixed(2)} ms   ^a+$ → ${linear.toFixed(3)} ms`);
}

console.log('');
console.log('=== riskScore ===');
for (const pattern of ['^a+$', '^(a+)+$', '(a|ab)+', '^(.*)$']) {
  console.log(`${pattern.padEnd(12)} → ${riskScore(pattern)}`);
}

console.log('');
console.log('=== diagnose ===');
console.log(JSON.stringify(diagnose('^(a+)+$')));
