'use strict';

const {
  stripTags,
  stripAllTags,
  collapseSpaces,
  stripDiacritics,
  toPersianChars,
  persianToLatin,
  mentions,
  hashtags,
  clean,
} = require('./text_clean');

console.log('=== جلسهٔ ۵۲: پاک‌سازی متن ===');
console.log(`clean → ${JSON.stringify(clean('<p>  سلام   دنیا </p>\n\n\n'))}`);
console.log(`stripDiacritics('كِتَابٌ') → ${stripDiacritics('كِتَابٌ')}`);
console.log(`toPersianChars('يك') → ${toPersianChars('يك')}`);
console.log(`persianToLatin('۱۲۳') → ${persianToLatin('۱۲۳')}`);
console.log(`mentions → ${JSON.stringify(mentions('سلام @Ali_1 و @sara'))}`);
console.log(`hashtags → ${JSON.stringify(hashtags('تست #regex و #متن_فارسی'))}`);
console.log('');
console.log('=== تله‌ها ===');
const html = '<a title="x > y">link</a>';
console.log(`stripTags  → ${JSON.stringify(stripTags(html))}`);
console.log(`stripAllTags → ${JSON.stringify(stripAllTags(html))}`);
console.log('');
console.log('=== فاصله‌های نامرئی ===');
const zwnj = 'می\u200cرود';
console.log(`ZWNJ: length=${zwnj.length} collapse=${JSON.stringify(collapseSpaces(zwnj))} \\s=${/\s/.test('\u200c')}`);
console.log(`NBSP: \\s=${/\s/.test('\u00a0')} collapse=${JSON.stringify(collapseSpaces('a\u00a0\u00a0b'))}`);
console.log('');
console.log('=== ارقام ===');
console.log(`'۱۲۳ و 456' match(/\\d+/) → ${JSON.stringify('۱۲۳ و 456'.match(/\d+/g))}`);
console.log(`'۱۲۳ و 456' match(/[\\u06F0-\\u06F9]+/) → ${JSON.stringify('۱۲۳ و 456'.match(/[\u06f0-\u06f9]+/g))}`);
console.log(`'😀'.length = ${'😀'.length} , [...'😀'].length = ${[...'😀'].length}`);
