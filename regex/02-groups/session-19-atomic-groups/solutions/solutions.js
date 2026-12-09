'use strict';

/** پاسخ تمرین‌های جلسهٔ ۱۹ (JS گروه اتمیک ندارد). */

function atomicAlternation(text) {
  return /^(?=(a|ab))\1c$/.test(String(text ?? ''));
}

function plainAlternation(text) {
  return /^(?:a|ab)c$/.test(String(text ?? ''));
}

function atomicQuoted(text) {
  return /^"(?=([^"]*))\1"$/.test(String(text ?? ''));
}

function atomicEmail(text) {
  return /^(?=(\w+))\1@(?=(\w+))\2\.(?=(\w+))\3$/.test(String(text ?? '').trim());
}

function emailGroups(text) {
  const m = /^(?=(\w+))\1@(?=(\w+))\2\.(?=(\w+))\3$/.exec(String(text ?? '').trim());
  return m ? m.slice(1) : null;
}

function supportsAtomic() {
  try {
    new RegExp('(?>a)');
    return true;
  } catch {
    return false;
  }
}

module.exports = {
  atomicAlternation,
  plainAlternation,
  atomicQuoted,
  atomicEmail,
  emailGroups,
  supportsAtomic,
};
