'use strict';

/**
 * الگوهای جلسهٔ ۳: متن ثابت، متاکاراکتر، escape.
 */
const CASES = [
  {
    name: 'متن ثابت ساده',
    pattern: 'hello',
    flags: '',
    positives: ['hello world', 'say hello'],
    negatives: ['Hello', 'helo'],
    note: 'حروف ثابت یکی‌یکی با متن مقایسه می‌شوند؛ بزرگی/کوچکی مهم است.',
  },
  {
    name: 'نقطهٔ escape‌شده در نام فایل',
    pattern: 'a\\.b',
    flags: '',
    positives: ['a.b', 'file a.b و'],
    negatives: ['axb', 'a b', 'aab'],
    note: 'بدون escape، a.b هر سه‌کاراکتری مثل axb را هم می‌گیرد.',
  },
  {
    name: 'پرانتز به‌عنوان متن',
    pattern: '\\(x\\)',
    flags: '',
    positives: ['(x)', 'مقدار (x) است'],
    negatives: ['x', '(y)'],
    note: 'پرانتز گروه‌بندی است؛ برای متن واقعی باید escape شود.',
  },
  {
    name: 'براکت به‌عنوان متن',
    pattern: '\\[done\\]',
    flags: '',
    positives: ['[done]'],
    negatives: ['done', '[Done]'],
    note: 'بدون escape، [done] یک کلاس کاراکتر است و فقط d/o/n/e را می‌گیرد.',
  },
  {
    name: 'همهٔ متاکاراکترها به‌صورت متن',
    pattern: '\\^\\$\\.\\*\\+\\?\\(\\)\\[\\]\\{\\}\\|\\\\',
    flags: '',
    positives: ['^$.*+?()[]{}|\\'],
    negatives: ['^$.*+?()[]{}|', 'abc'],
    note: 'ده متاکاراکتر پایه + خود بک‌اسلش؛ همه با \\ به متن تبدیل می‌شوند.',
  },
  {
    name: 'مسیر ویندوزی با بک‌اسلش',
    pattern: 'C:\\\\Users',
    flags: '',
    positives: ['C:\\Users\\saeed'],
    negatives: ['C:/Users', 'C:Users'],
    note: 'در رشتهٔ JS هر بک‌اسلش واقعی دو بار نوشته می‌شود؛ الگوی واقعی C:\\Users است.',
  },
  {
    name: 'متن یونیکد ساده',
    pattern: 'سلام',
    flags: '',
    positives: ['سلام دنیا', 'بگو سلام'],
    negatives: ['سلم', 'SALAM'],
    note: 'حروف فارسی هم متن ثابت‌اند؛ regex کاراکترمحور است، نه بایت‌محور.',
  },
  {
    name: 'escape علامت دلار',
    pattern: '\\$\\d\\d',
    flags: 'g',
    positives: ['$42', 'قیمت $99'],
    negatives: ['42', '$4'],
    note: '$ بدون escape لنگر انتهای رشته است.',
  },
];

function matches(testCase, text) {
  return new RegExp(testCase.pattern, testCase.flags).test(text);
}

/** همهٔ matchها با موقعیت. */
function findAll(testCase, text) {
  return [...text.matchAll(new RegExp(testCase.pattern, testCase.flags.includes('g') ? testCase.flags : `${testCase.flags}g`))].map(
    (m) => ({ value: m[0], index: m.index }),
  );
}

/** ورودی کاربر را به الگویی تبدیل می‌کند که «دقیقاً همان متن» را پیدا کند. */
function escapeRegExp(text) {
  return String(text).replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

module.exports = { CASES, matches, findAll, escapeRegExp };
