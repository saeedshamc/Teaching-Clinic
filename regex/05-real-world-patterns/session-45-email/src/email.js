'use strict';

/** جلسهٔ ۴۵: ایمیل — الگوی عملی، نه RFC کامل. */

const LABEL = '[A-Za-z0-9](?:[A-Za-z0-9-]*[A-Za-z0-9])?';
const PATTERN = new RegExp(`^[A-Za-z0-9._%+-]+@(?:${LABEL}\\.)+[A-Za-z]{2,}$`);
const EXTRACT = /[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}/g;

function isValid(value) {
  return PATTERN.test(String(value ?? ''));
}

function extract(text) {
  return String(text ?? '').match(EXTRACT) || [];
}

function localPart(value) {
  const m = /^([^@]+)@/.exec(String(value ?? ''));
  return m ? m[1] : null;
}

function domain(value) {
  const m = /@([^@]+)$/.exec(String(value ?? ''));
  return m ? m[1].toLowerCase() : null;
}

function mask(value) {
  const raw = String(value ?? '');
  const m = /^([^@]+)@([^@]+)$/.exec(raw);
  if (!m) return raw;
  const local = m[1];
  const hidden = local.length <= 2 ? '*'.repeat(local.length) : `${local[0]}***`;
  return `${hidden}@${m[2]}`;
}

function isUpperCaseDomain(value) {
  const d = domain(value);
  return d !== null && /[A-Z]/.test(String(value ?? '').split('@')[1] || '');
}

function normalize(value) {
  const raw = String(value ?? '').trim();
  const at = raw.lastIndexOf('@');
  if (at === -1) return raw;
  return `${raw.slice(0, at)}@${raw.slice(at + 1).toLowerCase()}`;
}

module.exports = { PATTERN, EXTRACT, isValid, extract, localPart, domain, mask, isUpperCaseDomain, normalize };
