'use strict';

/** جلسهٔ ۵۹: ابزار پاک‌سازی متن — از متن خام به متن آمادهٔ نمایش. */

const TAG_RE = /<\/?[a-z][a-z0-9]*\b(?:[^<>"']|"[^"]*"|'[^']*')*>/gi;
const CONTROL_RE = /[\u0000-\u0008\u000b\u000c\u000e-\u001f]/g;
const DIACRITIC_RE = /[\u064b-\u0652]/g;
const SPACE_RE = /[ \t\u00a0]+/g;
const BLANK_LINES_RE = /\n{3,}/g;
const SPACE_BEFORE_PUNCT_RE = /\s+([،؛,.!?؟:])/g;
const MULTI_PUNCT_RE = /([،؛,.!?؟:])\1+/g;

const EMAIL_RE = /[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}/g;
const URL_RE = /https?:\/\/[^\s<>"']+/g;
const PHONE_RE = /(?:\+?[0-9]{1,3}[ -]?)?(?:\(?0?9[0-9]{2}\)?[ -]?[0-9]{3}[ -]?[0-9]{4}|[0-9]{8})/g;
const DATE_RE = /\b[0-9]{4}-[0-9]{2}-[0-9]{2}\b/g;
const HASHTAG_RE = /#([\p{L}\p{N}_]{2,30})/gu;
const MENTION_RE = /@([a-z0-9_]{2,30})/gi;
const WORD_RE = /[\p{L}\p{N}_\u200c]+/gu;
const SENTENCE_RE = /[^.!?؟\n]+[.!?؟]?/gu;

const ARABIC = { 'ي': 'ی', 'ك': 'ک', 'ة': 'ه', '٤': '۴', '٥': '۵', '٦': '۶' };

function text(value) {
  return String(value ?? '');
}

function stripTags(value) {
  return text(value).replace(TAG_RE, ' ');
}

function stripDiacritics(value) {
  return text(value).replace(DIACRITIC_RE, '');
}

function toPersian(value) {
  return text(value).replace(/[يكة٤٥٦]/g, (ch) => ARABIC[ch] ?? ch);
}

function normalize(value) {
  return toPersian(stripDiacritics(stripTags(text(value)).replace(CONTROL_RE, '')));
}

function tidy(value) {
  return text(value)
    .replace(SPACE_RE, ' ')
    .replace(SPACE_BEFORE_PUNCT_RE, '$1')
    .replace(MULTI_PUNCT_RE, '$1')
    .replace(BLANK_LINES_RE, '\n\n')
    .trim();
}

function clean(value) {
  return tidy(normalize(value));
}

function matchAll(pattern, value) {
  return text(value).match(pattern) || [];
}

function entities(value) {
  const raw = text(value);
  return {
    emails: matchAll(EMAIL_RE, raw),
    urls: matchAll(URL_RE, raw),
    phones: matchAll(PHONE_RE, raw),
    dates: matchAll(DATE_RE, raw),
    hashtags: [...raw.matchAll(HASHTAG_RE)].map((m) => m[1]),
    mentions: [...raw.matchAll(MENTION_RE)].map((m) => m[1].toLowerCase()),
  };
}

function words(value) {
  return clean(value).match(WORD_RE) || [];
}

function sentences(value) {
  return (clean(value).match(SENTENCE_RE) || []).map((part) => part.trim()).filter(Boolean);
}

function stats(value) {
  const body = clean(value);
  return {
    chars: body.length,
    charsNoSpace: body.replace(/\s/g, '').length,
    words: words(body).length,
    sentences: sentences(body).length,
    paragraphs: body ? body.split(/\n{2,}/).filter(Boolean).length : 0,
  };
}

function summary(value, count = 2) {
  return sentences(value).slice(0, count).join(' ');
}

function report(value) {
  const numbers = stats(value);
  const found = entities(value);
  return [
    `نویسه: ${numbers.chars} (بدون فاصله: ${numbers.charsNoSpace})`,
    `واژه: ${numbers.words}، جمله: ${numbers.sentences}، بند: ${numbers.paragraphs}`,
    `ایمیل: ${found.emails.length}، نشانی: ${found.urls.length}، تلفن: ${found.phones.length}، تاریخ: ${found.dates.length}`,
    `هشتگ: ${found.hashtags.length}، منشن: ${found.mentions.length}`,
  ].join('\n');
}

module.exports = {
  TAG_RE,
  EMAIL_RE,
  URL_RE,
  PHONE_RE,
  DATE_RE,
  HASHTAG_RE,
  MENTION_RE,
  WORD_RE,
  stripTags,
  stripDiacritics,
  toPersian,
  normalize,
  tidy,
  clean,
  entities,
  words,
  sentences,
  stats,
  summary,
  report,
};
