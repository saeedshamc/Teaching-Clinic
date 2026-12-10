'use strict';

const { findAll, doubleDigits, bracketWords, splitLimit } = require('./patterns');

console.log(`Node ${process.version}`);
console.log(`findAll('ab 12 cd') → ${JSON.stringify(findAll('ab 12 cd', '[a-z]+'))}`);
console.log(`doubleDigits('a1b2') → ${JSON.stringify(doubleDigits('a1b2'))}`);
console.log(`bracketWords('ab 12 cd') → ${JSON.stringify(bracketWords('ab 12 cd'))}`);
console.log(`splitLimit('a,b,c', 2) → ${JSON.stringify(splitLimit('a,b,c', 2))}`);
console.log(`\\d روی ۱۲۳ → ${/\d/.test('۱۲۳')}`);
