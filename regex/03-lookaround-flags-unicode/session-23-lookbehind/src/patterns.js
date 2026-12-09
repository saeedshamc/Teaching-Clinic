'use strict';

/**
 * الگوهای جلسهٔ ۲۳: lookbehind.
 * lookbehind هم عرض صفر دارد، ولی به عقب نگاه می‌کند.
 */
const CASES = [
  {
    name: 'عدد بعد از px',
    pattern: String.raw`(?<=px)\d+`,
    positives: ['12px34', 'px34'],
    negatives: ['12px', '34px'],
    note: 'فقط بخش بعد از شرط مصرف می‌شود؛ px در تطابق نیست.',
  },
  {
    name: 'عددی که px قبلش نیست',
    pattern: String.raw`(?<!px)\d+`,
    positives: ['12px34'],
    negatives: ['px'],
    note: 'lookbehind منفی: شرط قبل نباید برقرار باشد. روی px34 عدد 4 می‌دهد.',
  },
  {
    name: 'd بعد از ab',
    pattern: String.raw`(?<=ab)d`,
    positives: ['abd'],
    negatives: ['acd', 'ab'],
    note: 'طول ثابت، در هر دو موتور کار می‌کند.',
  },
  {
    name: 'مبلغ بعد از $',
    pattern: String.raw`(?<=\$)\d+(?:\.\d+)?`,
    positives: ['$12.50', '$7'],
    negatives: ['12.50$'],
    note: 'علامت ارز شرط است، عدد تطابق.',
  },
  {
    name: 'خط تیره بین دو رقم',
    pattern: String.raw`(?<=\d)-(?=\d)`,
    positives: ['2024-01-02'],
    negatives: ['2024- 01', '-01'],
    note: 'دو lookaround از دو طرف، بدون مصرف رقم‌ها.',
  },
  {
    name: 'واژه بعد از فاصله',
    pattern: String.raw`(?<=\s)\w+`,
    positives: ['ab cd'],
    negatives: ['ab'],
    note: 'واژهٔ اول را نمی‌گیرد، چون فاصله قبلش نیست.',
  },
];

function matches(testCase, text) {
  return new RegExp(testCase.pattern, testCase.flags || '').test(text);
}

/** خروجی lookbehind: فقط بخش مصرف‌شده. */
function firstMatch(pattern, text) {
  const m = new RegExp(pattern).exec(String(text ?? ''));
  return m ? m[0] : null;
}

/** گروه داخل lookbehind: در JS طول متغیر مجاز است. */
function behindGroups(pattern, text) {
  const m = new RegExp(pattern).exec(String(text ?? ''));
  return m ? { match: m[0], groups: m.slice(1) } : null;
}

/** درج جداکنندهٔ هزار با lookbehind. */
function thousands(value) {
  return String(value ?? '').replace(/(?<=\d)(?=(\d{3})+$)/g, ',');
}

/** فقط وقتی خط تیره بین دو رقم است، به اسلش تبدیل کن. */
function fixDates(text) {
  return String(text ?? '').replace(/(?<=\d)-(?=\d)/g, '/');
}

module.exports = { CASES, matches, firstMatch, behindGroups, thousands, fixDates };
