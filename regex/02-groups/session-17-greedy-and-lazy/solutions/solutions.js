'use strict';

/** پاسخ تمرین‌های جلسهٔ ۱۷. */

function matchExtent(text) {
  const value = String(text ?? '');
  const greedy = /<b>.*<\/b>/.exec(value);
  const lazy = /<b>.*?<\/b>/.exec(value);
  return {
    greedy: greedy ? greedy[0] : null,
    lazy: lazy ? lazy[0] : null,
  };
}

function firstQuote(text) {
  const m = /".*?"/.exec(String(text ?? ''));
  return m ? m[0] : null;
}

function firstDigit(text) {
  const m = /\d+?/.exec(String(text ?? ''));
  return m ? m[0] : null;
}

function lazyRange(text) {
  const m = /a{2,4}?/.exec(String(text ?? ''));
  return m ? m[0] : null;
}

module.exports = { matchExtent, firstQuote, firstDigit, lazyRange };
