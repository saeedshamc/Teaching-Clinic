'use strict';

/**
 * الگوهای جلسهٔ ۲۲: lookahead.
 * lookahead عرض صفر دارد: چیزی مصرف نمی‌کند.
 */
const CASES = [
  {
    name: 'عدد قبل از px',
    pattern: String.raw`\d+(?=px)`,
    positives: ['12px', '12px 34em'],
    negatives: ['12em', '12'],
    note: 'فقط شرط را بررسی می‌کند؛ px در تطابق نمی‌آید.',
  },
  {
    name: 'عدد که px بعدش نیست',
    pattern: String.raw`\d+(?![\dpx])`,
    positives: ['34em'],
    negatives: ['12px'],
    note: 'بدون [\\dpx] موتور به رقم قبل برمی‌گردد و 1 می‌دهد.',
  },
  {
    name: 'foo قبل از bar',
    pattern: String.raw`foo(?=bar)`,
    positives: ['foobar'],
    negatives: ['foobaz'],
    note: 'تطابق فقط foo است، نه foobar.',
  },
  {
    name: 'foo که bar بعدش نیست',
    pattern: String.raw`foo(?!bar)`,
    positives: ['foobaz', 'foo'],
    negatives: ['foobar'],
    note: 'lookahead منفی: شرط نباید برقرار باشد.',
  },
  {
    name: 'رمز با حرف و رقم',
    pattern: String.raw`^(?=.*[a-z])(?=.*\d).{8,}$`,
    positives: ['abc12345'],
    negatives: ['abcdefgh', '12345678', 'abc123'],
    note: 'دو lookahead روی هم یعنی AND. نقطه خط جدید را نمی‌خورد.',
  },
  {
    name: 'هم a هم b',
    pattern: String.raw`^(?=.*a)(?=.*b).*$`,
    positives: ['ab', 'ba'],
    negatives: ['a', 'b'],
    note: 'هر lookahead از همان ابتدا کل رشته را می‌بیند.',
  },
];

function matches(testCase, text) {
  return new RegExp(testCase.pattern, testCase.flags || '').test(text);
}

/** خروجی lookahead: فقط بخش مصرف‌شده. */
function firstMatch(pattern, text) {
  const m = new RegExp(pattern).exec(String(text ?? ''));
  return m ? m[0] : null;
}

/** lookahead با گروه داخلش: گروه پر می‌شود، تطابق کوتاه می‌ماند. */
function peekGroups(pattern, text) {
  const m = new RegExp(pattern).exec(String(text ?? ''));
  return m ? { match: m[0], groups: m.slice(1) } : null;
}

function passwordOk(text) {
  return /^(?=.*[a-z])(?=.*\d).{8,}$/.test(String(text ?? ''));
}

module.exports = { CASES, matches, firstMatch, peekGroups, passwordOk };
