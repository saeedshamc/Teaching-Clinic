'use strict';

const { measure, doublingSteps } = require('./backtracking');

console.log('=== جلسهٔ ۵۳: هزینهٔ backtracking ===');
const failing = `${'a'.repeat(18)}b`;
for (const [name, re] of [
  ['^a+$', /^a+$/],
  ['^(a+)+$', /^(a+)+$/],
  ['^a*a*$', /^a*a*$/],
  ['a+$', /a+$/],
]) {
  console.log(`${name.padEnd(10)} failing=${String(re.test(failing)).padEnd(5)} ${measure(re, failing, 1).toFixed(3)}ms`);
}
console.log('');
console.log('=== رشد با اندازهٔ ورودی (الگوی کند) ===');
for (const step of doublingSteps(/^(a+)+$/, (n) => `${'a'.repeat(n)}b`, [12, 16, 20, 22])) {
  console.log(`n=${String(step.size).padStart(2)} → ${step.ms.toFixed(3)}ms`);
}
console.log('');
console.log('=== رشد با اندازهٔ ورودی (الگوی خطی) ===');
for (const step of doublingSteps(/^a+$/, (n) => `${'a'.repeat(n)}b`, [12, 16, 20, 22])) {
  console.log(`n=${String(step.size).padStart(2)} → ${step.ms.toFixed(3)}ms`);
}
console.log('');
console.log('=== حالت موفق ===');
const success = 'a'.repeat(18);
console.log(`^(a+)+$ روی ورودی موفق → ${measure(/^(a+)+$/, success, 1).toFixed(3)}ms`);
console.log(`^a+$ روی ورودی موفق → ${measure(/^a+$/, success, 1).toFixed(3)}ms`);
