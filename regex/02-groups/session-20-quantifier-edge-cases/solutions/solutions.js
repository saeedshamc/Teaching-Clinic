'use strict';

/** پاسخ تمرین‌های جلسهٔ ۲۰. */

function optionalDigits(text) {
  return /^\d{0,2}$/.test(String(text ?? ''));
}

function atLeastTwo(text) {
  return /^a{2,}$/.test(String(text ?? ''));
}

function repeatAbGroup(text) {
  return /^(?:ab){0,2}$/.test(String(text ?? ''));
}

function emptyLoopOk(text) {
  return /^(?:a*)*$/.test(String(text ?? ''));
}

/** خطای الگو را دسته‌بندی می‌کند: 'order' | 'repeat' | null. */
function errorKind(pattern) {
  try {
    new RegExp(pattern);
    return null;
  } catch (error) {
    if (/numbers out of order/.test(error.message)) return 'order';
    if (/Nothing to repeat/.test(error.message)) return 'repeat';
    return 'other';
  }
}

/** اولین تطابق حریص و تنبل را کنار هم می‌گذارد. */
function greedyVsLazy(text) {
  const greedy = /a{2,3}/.exec(text);
  const lazy = /a{2,3}?/.exec(text);
  return {
    greedy: greedy ? greedy[0] : null,
    lazy: lazy ? lazy[0] : null,
  };
}

/** قیمت با حداکثر دو رقم اعشار. نقطهٔ تنها پذیرفته نمی‌شود. */
function validPrice(text) {
  return /^-?\d+(?:\.\d{1,2})?$/.test(String(text ?? '').trim());
}

/** همان اعتبارسنج با {0,2}: نقطهٔ تنها رد می‌شود؟ */
function validPriceLoose(text) {
  return /^-?\d+(?:\.\d{0,2})?$/.test(String(text ?? '').trim());
}

module.exports = {
  optionalDigits,
  atLeastTwo,
  repeatAbGroup,
  emptyLoopOk,
  errorKind,
  greedyVsLazy,
  validPrice,
  validPriceLoose,
};
