'use strict';

/** جست‌وجوی هوشمند: بخش مشترک با جاوااسکریپت. */

function text(value) {
  return String(value ?? '');
}

function escapeRegExp(value) {
  return String(value ?? '').replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

function namedPairs(value) {
  return Array.from(text(value).matchAll(/(?<key>\w+)=(?<value>\w+)/g), (m) => ({
    key: m.groups.key,
    value: m.groups.value,
  }));
}

function overlappingSpans(value, word) {
  const needle = text(word);
  if (!needle) return [];
  const re = new RegExp(`(?=(${escapeRegExp(needle)}))`, 'g');
  return Array.from(text(value).matchAll(re), (m) => [m.index, m.index + needle.length]);
}

function words(value) {
  return text(value).match(/\p{L}+/gu) || [];
}

function splitLimited(value, limit) {
  const raw = text(value);
  const n = Number(limit);
  if (!Number.isInteger(n) || n <= 0) return [raw];
  const parts = [];
  let rest = raw;
  for (let i = 0; i < n; i += 1) {
    const index = rest.search(/[;,]/);
    if (index === -1) break;
    parts.push(rest.slice(0, index));
    rest = rest.slice(index + 1);
  }
  parts.push(rest);
  return parts.length === 1 ? [raw] : parts;
}

function isCode(value) {
  return /^[A-Z]{2}-\d{3}$/.test(text(value));
}

module.exports = { namedPairs, overlappingSpans, words, splitLimited, isCode };
