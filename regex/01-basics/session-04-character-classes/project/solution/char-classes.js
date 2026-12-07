'use strict';

const CLASSES = {
  digit: '[0-9]',
  lower: '[a-z]',
  upper: '[A-Z]',
  letter: '[A-Za-z]',
  vowel: '[aeiouAEIOU]',
  hex: '[0-9a-fA-F]',
  word: '[A-Za-z0-9_]',
  space: '[ \\t\\n\\r]',
};

/** کاراکتر عضو کدام کلاس‌هاست؟ */
function classOf(ch) {
  if ([...ch].length !== 1) throw new Error('فقط یک کاراکتر مجاز است');
  return Object.entries(CLASSES)
    .filter(([, source]) => new RegExp(`^${source}$`).test(ch))
    .map(([name]) => name);
}

/** شمارش اعضای هر کلاس در متن. */
function classify(text) {
  const counts = Object.fromEntries(Object.keys(CLASSES).map((k) => [k, 0]));
  let other = 0;
  for (const ch of text) {
    const names = classOf(ch);
    if (names.length === 0) {
      other += 1;
      continue;
    }
    for (const name of names) counts[name] += 1;
  }
  return { counts, other };
}

function formatReport(text) {
  const { counts, other } = classify(text);
  const order = ['digit', 'lower', 'upper', 'letter', 'vowel', 'hex', 'word', 'space'];
  const labels = {
    digit: 'ارقام',
    lower: 'حروف کوچک',
    upper: 'حروف بزرگ',
    letter: 'حروف',
    vowel: 'مصوت',
    hex: 'هگز',
    word: 'واژه',
    space: 'فاصله',
  };
  const parts = order.map((k) => `${labels[k]}: ${counts[k]}`);
  return [`متن: ${text}`, `${parts.join(' | ')} | غیرکلاس‌ها: ${other}`].join('\n');
}

module.exports = { CLASSES, classOf, classify, formatReport };

if (require.main === module) {
  console.log(formatReport('Hello 123 #tag! سلام'));
  console.log('');
  for (const ch of ['H', '1', '#', 'پ', ' ']) {
    console.log(`${ch} → ${classOf(ch).join('، ') || 'هیچ‌کدام'}`);
  }
}
