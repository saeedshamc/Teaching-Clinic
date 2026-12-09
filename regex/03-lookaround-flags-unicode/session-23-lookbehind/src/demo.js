'use strict';

const { CASES, matches, firstMatch, behindGroups, thousands, fixDates } = require('./patterns');

console.log('=== جلسهٔ ۲۳: lookbehind ===');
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

console.log('=== lookbehind چیزی از قبل مصرف نمی‌کند ===');
console.log(`(?<=px)\\d+ روی '12px34' → ${JSON.stringify(firstMatch('(?<=px)\\d+', '12px34'))}`);
console.log(`(?<!px)\\d+ روی '12px34' → ${JSON.stringify(firstMatch('(?<!px)\\d+', '12px34'))}`);
console.log(`(?<=ab)d روی 'abd' → ${JSON.stringify(firstMatch('(?<=ab)d', 'abd'))}`);
console.log(`(?<=\\$)\\d+ روی '$12' → ${JSON.stringify(firstMatch('(?<=\\$)\\d+', '$12'))}`);

console.log('');
console.log('=== طول متغیر: JS قبول، Python رد ===');
for (const [p, text] of [
  ['(?<=a|bc)d', 'bcd'],
  ['(?<=(\\d+))\\d', '123'],
  ['(?<=a{1,2})b', 'aab'],
]) {
  try {
    const m = new RegExp(p).exec(text);
    console.log(`${p} روی ${JSON.stringify(text)} → ${JSON.stringify(m ? { match: m[0], groups: m.slice(1) } : null)}`);
  } catch (e) {
    console.log(`${p} → خطا: ${e.message}`);
  }
}

console.log('');
console.log('=== ترکیب با lookahead ===');
console.log(`(?<=\\d)-(?=\\d) روی '2024-01-02' → ${JSON.stringify(firstMatch('(?<=\\d)-(?=\\d)', '2024-01-02'))}`);
console.log(`'2024-01-02'.replace(...) → ${JSON.stringify(fixDates('2024-01-02'))}`);
console.log(`'a-1'.replace(...) → ${JSON.stringify(fixDates('a-1'))}`);

console.log('');
console.log('=== درج جداکنندهٔ هزار ===');
for (const value of ['1234567', '123', '12', '']) {
  console.log(`${JSON.stringify(value)} → ${JSON.stringify(thousands(value))}`);
}

console.log('');
console.log('=== گروه خالی بین حرف و رقم ===');
console.log(JSON.stringify(behindGroups('(?<=\\w)(?=\\d)', 'a1')));

console.log('');
console.log('=== محدودیت‌ها ===');
try {
  new RegExp('(?<=x)?y');
  console.log('(?<=x)?y → ساخته شد');
} catch (e) {
  console.log(`(?<=x)?y → خطا: ${e.message}`);
}
console.log(`^\\K\\w+ روی 'ab' → ${JSON.stringify(firstMatch('^\\K\\w+', 'ab'))}`);
