'use strict';

/** خواندن و نوشتن برچسب حجم. */

const SIZE = /^(\d+)(?:\.(\d{0,2}))?([KMG]?B)$/;
const UNIT = /^[KMG]?B$/;

function normalize(text) {
  return String(text ?? '').trim().toUpperCase();
}

function parseSize(text) {
  const m = SIZE.exec(normalize(text));
  if (!m) return null;
  const frac = m[2] || '';
  const amount = Number(frac ? `${m[1]}.${frac}` : m[1]);
  return { amount, unit: m[3] };
}

function formatSize(size) {
  if (!size || typeof size !== 'object') return null;
  const { amount, unit } = size;
  if (typeof amount !== 'number' || !Number.isFinite(amount) || amount < 0) return null;
  if (!UNIT.test(String(unit ?? ''))) return null;
  const rounded = Math.round(amount * 100) / 100;
  return `${rounded}${unit}`;
}

function isValidSize(text) {
  return parseSize(text) !== null;
}

module.exports = { parseSize, formatSize, isValidSize, SIZE };
