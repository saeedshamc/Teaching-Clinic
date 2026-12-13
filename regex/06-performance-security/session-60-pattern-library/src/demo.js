'use strict';

const { ids, selfTest, validate, describe, LIBRARY } = require('./patterns');

console.log('=== جلسهٔ ۶۰: کتابخانهٔ الگو ===');
const rows = selfTest();
console.log('id'.padEnd(14) + 'case'.padStart(6) + '  ok');
for (const row of rows) {
  console.log(`${row.id.padEnd(14)}${String(row.cases).padStart(6)}  ${row.ok}`);
}
console.log('');
console.log(`همه پاس شد: ${rows.every((row) => row.ok)}`);
console.log(`تعداد الگو: ${ids().length}`);
console.log('');
console.log('=== نمونهٔ استفاده ===');
for (const [id, value] of [
  ['email', 'a@b.co'],
  ['email', 'a@b'],
  ['slug', 'Regex Course'],
  ['uuid', '123e4567-e89b-12d3-a456-426614174000'],
]) {
  console.log(`${id.padEnd(7)} ${JSON.stringify(value).padEnd(40)} ${JSON.stringify(validate(id, value))}`);
}
console.log('');
console.log('=== مستندها ===');
for (const entry of LIBRARY.slice(0, 3)) console.log(describe(entry.id));
