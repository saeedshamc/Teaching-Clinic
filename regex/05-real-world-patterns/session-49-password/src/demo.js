'use strict';

const { missingRules, isValid, isStrong, score, hasRepeats, mask } = require('./password');

console.log('=== جلسهٔ ۴۹: رمز عبور ===');
for (const value of ['Str0ng!Pass', 'alllowercase', 'Abcdef1!', 'Abc def1!', '12345678', 'Abcdef1']) {
  console.log(`${value.padEnd(16)} valid=${String(isValid(value)).padEnd(5)} score=${score(value)} missing=${JSON.stringify(missingRules(value))}`);
}
console.log('');
console.log(`isStrong('alllower1!') → ${isStrong('alllower1!')}`);
console.log(`isStrong('Str0ng!Pass') → ${isStrong('Str0ng!Pass')}`);
console.log(`hasRepeats('aaa1!xyz') → ${hasRepeats('aaa1!xyz')}`);
console.log(`hasRepeats('Aaa1!xyz') → ${hasRepeats('Aaa1!xyz')}`);
console.log(`mask('Str0ng!Pass') → ${mask('Str0ng!Pass')}`);
console.log('');
console.log('=== مقایسه با خط جدید ===');
console.log(`JS با "Abcde1!\\nxyz" → valid=${isValid('Abcde1!\nxyz')}`);
console.log(`JS با "Abcdef1!\\n" → ${/^[\s\S]{8,64}$/.test('Abcdef1!\n')}`);
console.log('');
console.log('=== هزینهٔ lookahead ===');
const value = 'A1!' + 'x'.repeat(29);
for (const [name, re] of [
  ['four lookaheads', /^(?=[\s\S]*[a-z])(?=[\s\S]*[A-Z])(?=[\s\S]*[0-9])(?=[\s\S]*[^A-Za-z0-9\s])[\s\S]{8,64}$/],
  ['rules separately', /^[\s\S]{8,64}$/],
]) {
  const t = process.hrtime.bigint();
  for (let i = 0; i < 100000; i += 1) re.test(value);
  console.log(`${name.padEnd(18)} ${(Number(process.hrtime.bigint() - t) / 1e6).toFixed(2)}ms`);
}
