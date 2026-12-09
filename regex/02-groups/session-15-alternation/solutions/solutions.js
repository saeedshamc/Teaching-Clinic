'use strict';

/** پاسخ تمرین‌های جلسهٔ ۱۵. */

const COLOR = /^(?:red|green|blue)$/i;
const ANIMAL = /^(cat|dog)$/;

function isAnimal(text) {
  return ANIMAL.test(String(text ?? '').trim());
}

function isFixedWords(text) {
  return /^(?:abc|def)$/.test(String(text ?? '').trim());
}

function isColor(text) {
  return COLOR.test(String(text ?? '').trim());
}

/**
 * با لنگر، backtracking شاخهٔ بلند را هم امتحان می‌کند؛
 * بدون لنگر، اولین شاخهٔ موفق برنده است.
 */
function matchExtent(text) {
  const shortFirst = /a|ab/.exec(String(text ?? ''));
  const longFirst = /ab|a/.exec(String(text ?? ''));
  return {
    shortFirst: shortFirst ? shortFirst[0] : null,
    longFirst: longFirst ? longFirst[0] : null,
  };
}

module.exports = { COLOR, ANIMAL, isAnimal, isFixedWords, isColor, matchExtent };
