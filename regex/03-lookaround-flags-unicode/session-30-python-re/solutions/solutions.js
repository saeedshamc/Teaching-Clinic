'use strict';

/** پاسخ تمرین‌های جلسهٔ ۳۰ (معادل جاوااسکریپت). */

function text(value) {
  return String(value ?? '');
}

function escapeRegExp(value) {
  return String(value ?? '').replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

function allNumbers(value) {
  return text(value).match(/\d+/g) || [];
}

function isValidCode(value) {
  return /^[A-Z]{2}-\d{3}$/.test(text(value));
}

function extractNamed(value) {
  const m = /(?<year>\d{4})-(?<month>\d{2})-(?<day>\d{2})/.exec(text(value));
  return m ? { ...m.groups } : null;
}

function replaceTags(value) {
  return text(value).replace(/\[(\/?\w+)\]/g, (_, tag) => `<${tag}>`);
}

function splitLimited(value, limit) {
  const raw = text(value);
  const n = Number(limit);
  if (!Number.isInteger(n) || n <= 0) return [raw];
  const parts = raw.split(';');
  if (parts.length <= n) return [raw];
  return [parts.slice(0, n).join(';'), parts.slice(n).join(';')];
}

function escapeInput(value, candidate) {
  return new RegExp(`^${escapeRegExp(value)}$`).test(text(candidate));
}

function matchOrSearch(value) {
  const raw = text(value);
  const m = /^[a-z]+/.exec(raw);
  const s = /[a-z]+/.exec(raw);
  return { match: m ? m[0] : null, search: s ? s[0] : null };
}

function overlappingSpans(value, word) {
  const needle = text(word);
  if (!needle) return [];
  const re = new RegExp(`(?=(${escapeRegExp(needle)}))`, 'g');
  return Array.from(text(value).matchAll(re), (m) => [m.index, m.index + needle.length]);
}

module.exports = {
  allNumbers,
  isValidCode,
  extractNamed,
  replaceTags,
  splitLimited,
  escapeInput,
  matchOrSearch,
  overlappingSpans,
};
