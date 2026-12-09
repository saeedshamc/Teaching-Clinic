'use strict';

/**
 * الگوهای جلسهٔ ۱۹: گروه اتمیک.
 * JavaScript `(?>)` ندارد؛ معادلش lookahead + backreference است.
 */
const CASES = [
  {
    name: 'aها و بعد b',
    pattern: String.raw`^(?=(a+))\1b$`,
    positives: ['aaab'],
    negatives: ['aaac', '', 'b'],
    note: 'معادل Python: ^(?>a+)b$.',
  },
  {
    name: 'alternation اتمیک',
    pattern: String.raw`^(?=(a|ab))\1c$`,
    positives: ['ac'],
    negatives: ['abc'],
    note: 'شاخهٔ a گرفته می‌شود و دیگر backtrack نمی‌کند.',
  },
  {
    name: 'رقم و نقطه',
    pattern: String.raw`^(?=(\d+))\1\.\d+$`,
    positives: ['12.5'],
    negatives: ['12.', '.5'],
    note: 'معادل Python: ^(?>\\d+)\\.\\d+$.',
  },
  {
    name: 'نقل‌قول ساده',
    pattern: String.raw`^"(?=([^"]*))\1"$`,
    positives: ['"abc"', '""'],
    negatives: ['"a"b"', 'abc'],
    note: 'کلاس نقیض جداکننده را نمی‌خورد، پس امن است.',
  },
  {
    name: 'ایمیل با سه گروه اتمیک',
    pattern: String.raw`^(?=(\w+))\1@(?=(\w+))\2\.(?=(\w+))\3$`,
    positives: ['a@b.co'],
    negatives: ['a@@b.co', 'a@b', '@b.co'],
    note: 'معادل Python: ^(?>\\w+)@(?>\\w+)\\.(?>\\w+)$.',
  },
  {
    name: 'بلوک ab اتمیک',
    pattern: String.raw`^(?=((?:ab)+))\1$`,
    positives: ['abab'],
    negatives: ['aba', 'abababx'],
    note: 'معادل Python: ^(?>(?:ab)+)$.',
  },
];

function matches(testCase, text) {
  return new RegExp(testCase.pattern, testCase.flags || '').test(text);
}

/** گروه اتمیک روی alternation: انتخاب اول قفل می‌شود. */
function atomicAlternation(text) {
  return /^(?=(a|ab))\1c$/.test(String(text ?? ''));
}

module.exports = { CASES, matches, atomicAlternation };
