'use strict';

const base = require('../src/redos');

const { guardInput, safeMatch, looksRisky, MAX_INPUT } = base;

const FIELDS = {
  email: { pattern: /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/, maxLength: 254 },
  username: { pattern: /^[a-z0-9_]{3,20}$/i, maxLength: 20 },
  phone: { pattern: /^\+?[0-9]{8,15}$/, maxLength: 16 },
};

function validateField(name, value) {
  const field = FIELDS[name];
  if (!field) return { valid: false, reason: 'unknown-field' };
  const check = guardInput(value, field.maxLength);
  if (!check.allowed) return { valid: false, reason: check.reason };
  const result = safeMatch(field.pattern, value, { limit: field.maxLength });
  if (result.reason) return { valid: false, reason: result.reason };
  return { valid: result.matched, reason: result.matched ? '' : 'format', ms: result.ms };
}

function validateForm(values) {
  const out = {};
  for (const [name, value] of Object.entries(values)) {
    out[name] = validateField(name, value);
  }
  return out;
}

function formOk(values) {
  return Object.values(validateForm(values)).every((field) => field.valid);
}

function audit(sources) {
  return sources.map((source) => ({
    source,
    risky: looksRisky(source),
    length: String(source).length,
  }));
}

function blockedCount(results) {
  return results.filter((result) => result.blocked || result.reason).length;
}

module.exports = { ...base, FIELDS, MAX_INPUT, validateField, validateForm, formOk, audit, blockedCount };
