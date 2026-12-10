'use strict';

const { replaceAll, replaceInFiles, preview, template, replaceMultiline, countMatches } = require('./replace');

console.log('=== جلسهٔ ۴۱: Find & Replace ===');
console.log(`replaceAll('a1b22', '(\\d+)', '[$1]') → ${JSON.stringify(replaceAll('a1b22', '(\\d+)', '[$1]'))}`);
console.log(`replaceAll با نام → ${JSON.stringify(replaceAll('ab 12', '(?<w>[a-z]+)', '<$<w>>'))}`);
console.log(`replaceAll با i → ${JSON.stringify(replaceAll('Cat cat', 'cat', 'dog', 'gi'))}`);
console.log('');
const files = { 'a.txt': 'v1', 'b.txt': 'v2', 'c.txt': 'none' };
const result = replaceInFiles(files, 'v(\\d)', 'V$1');
console.log(`replaceInFiles → ${JSON.stringify(result.files)}`);
console.log(`changed=${result.changed} matches=${result.matches}`);
console.log('');
console.log('preview:');
console.log(preview('a\nb', 'a\nB'));
console.log('');
console.log(`template('w') → ${JSON.stringify(template('w'))}`);
console.log(`replaceMultiline → ${JSON.stringify(replaceMultiline('a\nb', 'a\\nb', 'AB'))}`);
console.log(`replaceAll بدون s → ${JSON.stringify(replaceAll('a\nb', 'a.b', 'AB'))}`);
console.log(`countMatches → ${countMatches('a1b22', '\\d')}`);
