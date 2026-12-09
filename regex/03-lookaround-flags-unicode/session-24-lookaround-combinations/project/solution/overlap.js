'use strict';

/** یابندهٔ تطابق هم‌پوشان. */

function escapeWord(word) {
  return String(word ?? '').replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

function safeText(text) {
  return String(text ?? '');
}

function findOverlaps(text, word) {
  const value = safeText(text);
  const needle = String(word ?? '');
  if (needle.length === 0) return [];
  const pattern = new RegExp(`(?=(${escapeWord(needle)}))`, 'g');
  return Array.from(value.matchAll(pattern), (m) => m.index);
}

function countPlain(text, word) {
  const needle = String(word ?? '');
  if (needle.length === 0) return 0;
  return safeText(text).split(needle).length - 1;
}

function windows(text, size) {
  const value = safeText(text);
  const width = Number(size);
  if (!Number.isInteger(width) || width <= 0) return [];
  const pattern = new RegExp(`(?=(.{${width}}))`, 'gs');
  return Array.from(value.matchAll(pattern), (m) => m[1]);
}

function isValidWord(word) {
  return /^\w+$/u.test(safeText(word));
}

module.exports = { findOverlaps, countPlain, windows, isValidWord };
