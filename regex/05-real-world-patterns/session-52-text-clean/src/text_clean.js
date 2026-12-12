'use strict';

/** جلسهٔ ۵۲: استخراج و پاک‌سازی متن — HTML، فاصله، اعراب و ارقام فارسی. */

const TAG_RE = /<[^>]+>/g;
const SAFE_TAG_RE = /<\/?[a-z][a-z0-9]*\b(?:[^<>"']|"[^"]*"|'[^']*')*>/gi;
const SPACE_RE = /[ \t\u00a0]+/g;
const NEWLINE_RE = /\n{3,}/g;
const DIACRITIC_RE = /[\u064b-\u0652]/g;
const CONTROL_RE = /[\u0000-\u0008\u000b\u000c\u000e-\u001f]/g;
const LATIN_DIGIT_RE = /[0-9]+/g;
const PERSIAN_DIGIT_RE = /[\u06f0-\u06f9]+/g;
const MENTION_RE = /@([a-z0-9_]{2,30})/gi;
const HASHTAG_RE = /#([\p{L}\p{N}_]{2,30})/gu;
const AT_RE = /\s+([،؛,.!?])/g;
const ARABIC_TO_PERSIAN = { 'ي': 'ی', 'ك': 'ک', 'ة': 'ه', '٤': '۴', '٥': '۵', '٦': '۶' };

function text(value) {
  return String(value ?? '');
}

function stripTags(value) {
  return text(value).replace(SAFE_TAG_RE, ' ');
}

function stripAllTags(value) {
  return text(value).replace(TAG_RE, ' ');
}

function collapseSpaces(value) {
  return text(value).replace(SPACE_RE, ' ').replace(NEWLINE_RE, '\n\n').trim();
}

function stripDiacritics(value) {
  return text(value).replace(DIACRITIC_RE, '');
}

function stripControls(value) {
  return text(value).replace(CONTROL_RE, '');
}

function toPersianChars(value) {
  return text(value).replace(/[يكة٤٥٦]/g, (ch) => ARABIC_TO_PERSIAN[ch] ?? ch);
}

function persianToLatin(value) {
  return text(value).replace(/[\u06f0-\u06f9]/g, (ch) => String(ch.charCodeAt(0) - 0x06f0));
}

function latinToPersian(value) {
  return text(value).replace(/[0-9]/g, (ch) => String.fromCharCode(0x06f0 + Number(ch)));
}

function extractDigits(value) {
  return text(value).match(LATIN_DIGIT_RE) || [];
}

function extractPersianDigits(value) {
  return text(value).match(PERSIAN_DIGIT_RE) || [];
}

function mentions(value) {
  return [...text(value).matchAll(MENTION_RE)].map((m) => m[1].toLowerCase());
}

function hashtags(value) {
  return [...text(value).matchAll(HASHTAG_RE)].map((m) => m[1]);
}

function fixPunctuation(value) {
  return text(value).replace(AT_RE, '$1');
}

function clean(value) {
  return fixPunctuation(collapseSpaces(stripDiacritics(stripControls(stripTags(stripAllTags(value))))));
}

module.exports = {
  TAG_RE,
  SAFE_TAG_RE,
  SPACE_RE,
  DIACRITIC_RE,
  CONTROL_RE,
  LATIN_DIGIT_RE,
  PERSIAN_DIGIT_RE,
  MENTION_RE,
  HASHTAG_RE,
  stripTags,
  stripAllTags,
  collapseSpaces,
  stripDiacritics,
  stripControls,
  toPersianChars,
  persianToLatin,
  latinToPersian,
  extractDigits,
  extractPersianDigits,
  mentions,
  hashtags,
  fixPunctuation,
  clean,
};
