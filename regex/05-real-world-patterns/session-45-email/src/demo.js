'use strict';

const { isValid, extract, localPart, domain, mask, normalize } = require("./email");

console.log('=== جلسهٔ ۴۵: ایمیل ===');
const samples = ['a@b.co', 'first.last+tag@sub.example.com', 'a@b', 'a@b..com', 'a@-b.com', 'A@Ex.COM'];
for (const value of samples) {
  console.log(`${value.padEnd(30)} valid=${isValid(value)}`);
}
console.log('');
console.log(`extract → ${JSON.stringify(extract('mail a@b.co و c@d.org.'))}`);
console.log(`localPart('A.B@Ex.com') → ${JSON.stringify(localPart('A.B@Ex.com'))}`);
console.log(`domain('A.B@Ex.Com') → ${JSON.stringify(domain('A.B@Ex.Com'))}`);
console.log(`mask('saeed@example.com') → ${JSON.stringify(mask('saeed@example.com'))}`);
console.log(`mask('ab@example.com') → ${JSON.stringify(mask('ab@example.com'))}`);
console.log(`normalize('  A@Ex.COM ') → ${JSON.stringify(normalize('  A@Ex.COM '))}`);
