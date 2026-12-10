'use strict';

const {
  PATTERN,
  EXTRACT,
  isValid,
  extract,
  localPart,
  domain,
  mask,
  normalize,
} = require('../src/email');

function rejectReason(value) {
  const raw = String(value ?? '');
  if (!raw) return 'خالی';
  if ((raw.match(/@/g) || []).length !== 1) return 'تعداد @';
  const [local, dmn] = raw.split('@');
  if (!/^[A-Za-z0-9._%+-]+$/.test(local)) return 'کاراکتر محلی';
  if (!/^(?:[A-Za-z0-9](?:[A-Za-z0-9-]*[A-Za-z0-9])?\.)+[A-Za-z]{2,}$/.test(dmn)) return 'دامنه';
  return null;
}

module.exports = { PATTERN, EXTRACT, isValid, extract, localPart, domain, mask, normalize, rejectReason };
