'use strict';

/** اعتبارسنج رمز عبور با lookahead. */

const RULES = [
  ['lower', /[a-z]/],
  ['upper', /[A-Z]/],
  ['digit', /\d/],
  ['symbol', /[^A-Za-z0-9]/],
  ['length', /^[\s\S]{8,}$/],
];

const STRICT = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[^A-Za-z0-9]).{8,}$/;
const STRICT_ANY = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[^A-Za-z0-9])[\s\S]{8,}$/;

function safeText(text) {
  return String(text ?? '');
}

function checkPassword(text) {
  const value = safeText(text);
  const missing = RULES.filter(([, pattern]) => !pattern.test(value)).map(([name]) => name);
  return { ok: missing.length === 0, missing };
}

function validatePassword(text) {
  return STRICT_ANY.test(safeText(text));
}

function validatePasswordStrict(text) {
  return STRICT.test(safeText(text));
}

function explain(text) {
  const { ok, missing } = checkPassword(text);
  return ok ? 'ok' : missing.join(',');
}

module.exports = { RULES, checkPassword, validatePassword, validatePasswordStrict, explain };
