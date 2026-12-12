'use strict';

const { MAX_INPUT, guardInput, safeMatch, attackInputs, defenseReport, verdict, looksRisky } = require('./redos');

console.log('=== جلسهٔ ۵۵: ReDoS و دفاع ===');
console.log(`سقف ورودی = ${MAX_INPUT} نویسه`);
console.log(`guardInput('a'.repeat(600)) → ${JSON.stringify(guardInput('a'.repeat(600)))}`);
console.log('');
console.log('=== حمله بدون دفاع (اندازهٔ کوچک) ===');
for (const size of [18, 22]) {
  const input = `${'a'.repeat(size)}b`;
  const start = process.hrtime.bigint();
  /^(a+)+$/.test(input);
  const ms = Number(process.hrtime.bigint() - start) / 1e6;
  console.log(`n=${size} → ${ms.toFixed(3)}ms`);
}
console.log('');
console.log('=== همان ورودی با سقف ===');
const inputs = attackInputs(2048);
for (const result of defenseReport(/^(a+)+$/, inputs)) {
  console.log(`length=${String(result.length).padStart(4)} blocked=${String(result.blocked).padEnd(5)} reason=${result.reason || '-'}`);
}
console.log(`verdict → ${verdict(defenseReport(/^(a+)+$/, inputs))}`);
console.log('');
console.log('=== دفاع ساختاری ===');
for (const item of [
  { name: 'phone', source: '^\\d{3}-\\d{4}$' },
  { name: 'nested', source: '^(a+)+$' },
]) {
  console.log(`${item.name.padEnd(8)} looksRisky=${looksRisky(item.source)}`);
}
console.log(`safeMatch(/^\\d+$/, '123') → ${JSON.stringify(safeMatch(/^\d+$/, '123'))}`);
