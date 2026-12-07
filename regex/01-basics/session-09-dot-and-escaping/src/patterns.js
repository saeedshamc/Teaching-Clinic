'use strict';

/** الگوهای جلسهٔ ۹: نقطه، escape و کاراکترهای ویژه. */
const CASES = [
  {
    name: 'نقطه هر کاراکتری جز خط جدید',
    pattern: 'a.b',
    positives: ['axb', 'a b', 'a-b', 'a1b'],
    negatives: ['ab', 'a\nb'],
    note: 'نقطه دقیقاً یک کاراکتر است و خط جدید را نمی‌گیرد.',
  },
  {
    name: 'نقطهٔ escape‌شده',
    pattern: 'a\\.b',
    positives: ['a.b'],
    negatives: ['axb', 'a b'],
    note: 'برای نقطهٔ واقعی باید escape شود.',
  },
  {
    name: 'with dotAll (s)',
    pattern: 'a.b',
    flags: 's',
    positives: ['a\nb', 'axb'],
    negatives: ['ab'],
    note: 'فلگ s باعث می‌شود نقطه خط جدید را هم بگیرد.',
  },
  {
    name: 'کد هگز کاراکتر',
    pattern: '\\x41\\x42',
    positives: ['AB'],
    negatives: ['ab', 'A B'],
    note: '\\xNN یک کاراکتر با کد هگز می‌سازد.',
  },
  {
    name: 'کد یونیکد',
    pattern: '\\u0645\\u06CC',
    positives: ['می'],
    negatives: ['م ی'],
    note: 'دو کاراکتر یونیکد «م» و «ی».',
  },
  {
    name: 'بک‌اسلش واقعی',
    pattern: 'C:\\\\temp',
    positives: ['C:\\temp'],
    negatives: ['C:/temp', 'C:temp'],
    note: 'هر بک‌اسلش واقعی دو بک‌اسلش در الگو.',
  },
  {
    name: 'ایدهٔ [\\s\\S] برای هر کاراکتر',
    pattern: 'a[\\s\\S]b',
    positives: ['a\nb', 'axb'],
    negatives: ['ab'],
    note: 'کلاس ترکیبی \\s و \\S همه‌چیز را می‌گیرد، از جمله خط جدید؛ بدون فلگ s.',
  },
  {
    name: 'دامنهٔ نام با نقطه',
    pattern: 'example\\.com',
    positives: ['example.com'],
    negatives: ['exampleXcom', 'examplecom'],
    note: 'بدون escape، example.com با exampleXcom هم match می‌شود.',
  },
];

function matches(testCase, text) {
  return new RegExp(testCase.pattern, testCase.flags || '').test(text);
}

/** تبدیل هر متن دلخواه (حتی چندخطی) به الگویی که دقیقاً همان را بگیرد. */
function textToPattern(text) {
  const special = new Set(['.', '^', '$', '*', '+', '?', '{', '}', '[', ']', '|', '(', ')', '\\']);
  let out = '';
  for (const ch of String(text)) {
    if (ch === '\n') out += '\\n';
    else if (ch === '\r') out += '\\r';
    else if (ch === '\t') out += '\\t';
    else if (special.has(ch)) out += `\\${ch}`;
    else out += ch;
  }
  return out;
}

module.exports = { CASES, matches, textToPattern };
