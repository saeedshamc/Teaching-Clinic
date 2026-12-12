'use strict';

const { analyze, engineHint, toGoSyntax } = require('./safe_re2');

console.log('=== جلسهٔ ۵۷: زیرمجموعهٔ خطی و RE2 ===');
const samples = [
  '^\\d{3}-\\d{4}$',
  '^[a-z]+@[a-z]+\\.[a-z]{2,}$',
  '(?=.*[A-Z]).{8,}',
  '(a)\\1',
  '(?>a+)b',
  '(?<year>\\d{4})-(?<month>\\d{2})',
];
for (const source of samples) {
  const result = analyze(source);
  console.log(
    `${source.padEnd(34)} linear=${String(result.linear).padEnd(5)} engine=${engineHint(source).padEnd(4)} ${JSON.stringify(result.unsupported)}`,
  );
}
console.log('');
console.log('=== تبدیل نام گروه برای Go ===');
console.log(`${'(?<year>\\d{4})'} → ${toGoSyntax('(?<year>\\d{4})')}`);
console.log('');
console.log('=== همان الگو در دو موتور (اندازهٔ کوچک) ===');
const input = `${'a'.repeat(22)}b`;
const start = process.hrtime.bigint();
/^(a+)+$/.test(input);
console.log(`JS (backtracking) n=22 → ${(Number(process.hrtime.bigint() - start) / 1e6).toFixed(3)}ms`);
console.log('Go (RE2) را با «go run src/re2_probe.go» بسنج');
