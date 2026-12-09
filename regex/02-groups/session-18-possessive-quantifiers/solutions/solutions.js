'use strict';

/** پاسخ تمرین‌های جلسهٔ ۱۸ (JavaScript possessive ندارد). */

function supportsPossessive() {
  try {
    new RegExp('a*+');
    return true;
  } catch {
    return false;
  }
}

/** معادل اتمیک: lookahead حریص، بعد backreference. */
function atomicQuoted(text) {
  return /^"(?=(.*))\1"$/.test(String(text ?? ''));
}

function isSimpleEmail(text) {
  return /^\w+@\w+\.\w+$/.test(String(text ?? '').trim());
}

function repeatingA(text) {
  const greedy = /^a*a$/.exec(String(text ?? ''));
  return { greedy: greedy ? greedy[0] : null, possessive: null };
}

module.exports = { supportsPossessive, atomicQuoted, isSimpleEmail, repeatingA };
