'use strict';

const { matchAll, doubleDigits, bracketWord, splitLimit } = require('./patterns');

console.log(`Node ${process.version}`);
console.log(`matchAll → ${JSON.stringify(matchAll('a1b22', '\\d+'))}`);
console.log(`doubleDigits → ${JSON.stringify(doubleDigits('a1b2'))}`);
console.log(`bracketWord → ${JSON.stringify(bracketWord('ab 12'))}`);
console.log(`splitLimit 2 → ${JSON.stringify(splitLimit('a,b,c', 2))}`);
console.log(`splitLimit 1 → ${JSON.stringify(splitLimit('a,b,c', 1))}`);
console.log(`\\d با u روی ۱۲۳ → ${/^\d+$/u.test('۱۲۳')}`);
console.log(`\\p{Nd} با u روی ۱۲۳ → ${/^\p{Nd}+$/u.test('۱۲۳')}`);
console.log(`(?<=a+)b روی aab → ${/(?<=a+)b/.test('aab')}`);
try {
  new RegExp('a++b');
} catch (err) {
  console.log(`a++b → ${err.name}: ${err.message}`);
}
try {
  new RegExp('(?x) a');
} catch (err) {
  console.log(`(?x) a → ${err.name}: ${err.message}`);
}
