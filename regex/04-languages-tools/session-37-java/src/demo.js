'use strict';

const { replaceWords, splitLimit, quoteLiteral } = require('./patterns');

console.log(`Node ${process.version}`);
console.log(`replaceWords('ab 12 cd') → ${JSON.stringify(replaceWords('ab 12 cd'))}`);
console.log(`splitLimit('a,b,c', 2) → ${JSON.stringify(splitLimit('a,b,c', 2))}`);
console.log(`quoteLiteral('a.b') → ${JSON.stringify(quoteLiteral('a.b'))}`);
console.log(`\\Q...\\E → ${(function () { try { new RegExp('\\Qa.b\\E'); return 'پذیرفته شد'; } catch (e) { return e.name; } })()}`);
console.log(`(?<=a+)b روی aab → ${/(?<=a+)b/.test('aab')}`);
