'use strict';

/** الگوهای جلسهٔ ۷: مرز واژه. */
const CASES = [
  {
    name: '\\bcat\\b کلمهٔ کامل',
    pattern: '\\bcat\\b',
    positives: ['a cat.', 'cat', 'cat-food'],
    negatives: ['concatenate', 'cats', 'scat'],
    note: 'مرز واژه بین کاراکتر واژه (\\w) و غیرواژه است.',
  },
  {
    name: '\\bcat فقط شروع واژه',
    pattern: '\\bcat',
    positives: ['cat', 'cats', 'cat!'],
    negatives: ['concat', 'scat'],
    note: '\\b ابتدای واژه را قید می‌کند، انتها آزاد است.',
  },
  {
    name: 'cat\\b فقط پایان واژه',
    pattern: 'cat\\b',
    positives: ['cat', 'copycat', 'cat!'],
    negatives: ['cats', 'catalog'],
    note: 'انتهای واژه؛ ابتدا آزاد.',
  },
  {
    name: '\\Bcat\\B داخل واژه',
    pattern: '\\Bcat\\B',
    positives: ['concatenate', 'copycatx'],
    negatives: ['cat', 'a cat', 'cats'],
    note: '\\B یعنی «مرز واژه نباشد».',
  },
  {
    name: '\\b\\d\\d\\b عدد کامل',
    pattern: '\\b\\d\\d\\b',
    positives: ['a 42 b', '42'],
    negatives: ['421', 'a42'],
    note: 'اعداد هم واژه‌اند؛ 42 در «421» عدد کامل نیست.',
  },
  {
    name: 'دو مرز در یک الگو',
    pattern: '\\bfoo\\b',
    positives: ['foo', 'a foo b', '(foo)'],
    negatives: ['foobar', 'barfoo'],
    note: 'کلمهٔ foo فقط به‌صورت مستقل.',
  },
  {
    name: 'مرز در ابتدای متن',
    pattern: '\\bword',
    positives: ['word here', 'a word'],
    negatives: ['sword'],
    note: 'ابتدای متن هم مرز واژه است.',
  },
  {
    name: 'مرز با خط تیره',
    pattern: '\\bfoo\\b',
    positives: ['foo-bar'],
    negatives: ['foobar'],
    note: 'خط تیره غیرواژه است، پس مرز ایجاد می‌کند.',
  },
];

function matches(testCase, text) {
  return new RegExp(testCase.pattern, testCase.flags || '').test(text);
}

/** در JavaScript، \b حروف فارسی را واژه نمی‌داند. */
function persianBoundaryDemo() {
  return {
    persianWordBoundary: /\bسلام\b/.test('سلام دنیا'),
    asciiWordBoundary: /\bhello\b/.test('hello world'),
    backspaceInClass: /[\b]/.test('\b'),
  };
}

module.exports = { CASES, matches, persianBoundaryDemo };
