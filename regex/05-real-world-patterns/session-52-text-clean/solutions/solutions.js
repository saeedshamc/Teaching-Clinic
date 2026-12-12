'use strict';

const base = require('../src/text_clean');

const {
  clean,
  collapseSpaces,
  stripDiacritics,
  toPersianChars,
  fixPunctuation,
  persianToLatin,
  mentions,
  hashtags,
  extractDigits,
} = base;

const WORD_RE = /[\p{L}\p{N}_\u200c]+/gu;
const SENTENCE_RE = /[^.!?؟\n]+[.!?؟]?/gu;

function canonical(value) {
  return fixPunctuation(collapseSpaces(stripDiacritics(toPersianChars(clean(value)))));
}

function words(value) {
  return canonical(value).match(WORD_RE) || [];
}

function topWords(value, limit = 3) {
  const counts = new Map();
  for (const word of words(value)) {
    const key = word.toLowerCase();
    if (key.length < 2) continue;
    counts.set(key, (counts.get(key) || 0) + 1);
  }
  return [...counts.entries()]
    .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))
    .slice(0, limit)
    .map(([word, count]) => ({ word, count }));
}

function sentences(value) {
  return (canonical(value).match(SENTENCE_RE) || []).map((part) => part.trim()).filter(Boolean);
}

function summary(value, count = 2) {
  return sentences(value).slice(0, count).join(' ');
}

function searchKey(value) {
  return canonical(value)
    .replace(/[^\p{L}\p{N}\s]/gu, '')
    .replace(/\s+/g, ' ')
    .toLowerCase();
}

function extractAll(value) {
  return {
    mentions: mentions(value),
    hashtags: hashtags(value),
    latinDigits: extractDigits(value),
    persianDigits: persianToLatin(collapseSpaces(value)).match(/[0-9]+/g) || [],
  };
}

module.exports = { ...base, canonical, words, topWords, sentences, summary, searchKey, extractAll };
