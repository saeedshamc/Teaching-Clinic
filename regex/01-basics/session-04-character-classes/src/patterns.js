'use strict';

/** الگوهای جلسهٔ ۴: کلاس کاراکتر، بازه و نقیض. */
const CASES = [
  {
    name: 'کلاس ساده: مصوت‌ها',
    pattern: '[aeiou]',
    positives: ['cat', 'sun'],
    negatives: ['sky', '123'],
    note: '[aeiou] دقیقاً یک کاراکتر از مجموعهٔ داخل براکت را می‌گیرد.',
  },
  {
    name: 'نقیض کلاس: هر چیزی جز مصوت',
    pattern: '[^aeiou]',
    positives: ['sky'],
    negatives: ['aeiou'],
    note: '^ در ابتدای کلاس یعنی نقیض؛ [^aeiou] با فاصله و رقم و خط جدید هم match می‌شود.',
  },
  {
    name: 'بازهٔ حروف کوچک',
    pattern: '[a-z]',
    positives: ['a', 'm', 'z'],
    negatives: ['A', '5'],
    note: '[a-z] حرف بزرگ را نمی‌گیرد؛ بازه به بزرگی/کوچکی حساس است.',
  },
  {
    name: 'بازهٔ حروف بزرگ',
    pattern: '[A-Z]',
    positives: ['A', 'Z'],
    negatives: ['a', 'z'],
    note: 'برای هر دو، [a-zA-Z] یا فلگ i لازم است.',
  },
  {
    name: 'دو بازه در یک کلاس',
    pattern: '[a-zA-Z]',
    positives: ['a', 'Q'],
    negatives: ['1', '_'],
    note: 'بازه‌ها پشت سر هم می‌آیند، بدون هیچ جداکننده.',
  },
  {
    name: 'ارقام هگزادسیمال',
    pattern: '[0-9a-fA-F]',
    positives: ['9', 'b', 'F'],
    negatives: ['g', 'G', 'x'],
    note: 'بازهٔ حرفی فقط تا f است.',
  },
  {
    name: 'خط تیره در ابتدای کلاس',
    pattern: '[-a]',
    positives: ['-', 'a'],
    negatives: ['b', 'z'],
    note: 'خط تیره در ابتدا (یا انتها) متن است، نه بازه.',
  },
  {
    name: 'خط تیرهٔ escape‌شده در وسط',
    pattern: '[a\\-z]',
    positives: ['a', '-', 'z'],
    negatives: ['b', 'm'],
    note: 'در وسط کلاس، - بازه می‌سازد؛ برای متن بودن باید escape شود.',
  },
  {
    name: 'کرکره به‌عنوان عضو کلاس',
    pattern: '[\\]]',
    positives: [']'],
    negatives: ['[', 'x'],
    note: '] کلاس را می‌بندد؛ برای عضویت باید escape شود (یا اولین کاراکتر باشد).',
  },
  {
    name: 'کلاس حروف فارسی',
    pattern: '[ابپت]',
    positives: ['ا', 'ب'],
    negatives: ['ج', 'a'],
    note: 'کاراکترهای یونیکد را می‌توان مستقیم در کلاس گذاشت.',
  },
  {
    name: 'کلاس + متن ثابت',
    pattern: '[A-Z][a-z][a-z]',
    positives: ['Ali', 'Bob'],
    negatives: ['ali', 'ALI', 'Al'],
    note: 'هر کلاس یک کاراکتر مصرف می‌کند؛ سه کلاس پشت‌سرهم سه کاراکتر.',
  },
];

function matches(testCase, text) {
  return new RegExp(testCase.pattern, testCase.flags || '').test(text);
}

module.exports = { CASES, matches };
