'use strict';

const { CASES, runMatrix, docTable, legacyPatterns } = require('./spec');

console.log('=== جلسهٔ ۴۴: ماتریس تست ===');
const matrix = runMatrix(CASES);
for (const result of matrix.results) {
  const status = result.failures.length === 0 ? 'PASS' : 'FAIL';
  console.log(`${status}  ${result.name.padEnd(14)} ${result.total} نمونه  ${result.pattern}`);
  for (const failure of result.failures) console.log(`      ${failure}`);
}
console.log(`جمع: ${matrix.passed}/${matrix.total} پاس، ${matrix.failed} شکست`);
console.log('');
console.log('=== مستند تولیدشده ===');
console.log(docTable(CASES));
console.log('');
console.log('=== الگوهای قدیمی ===');
for (const row of legacyPatterns()) {
  console.log(`${row.old} → ${row.new}  (${row.reason})`);
}
