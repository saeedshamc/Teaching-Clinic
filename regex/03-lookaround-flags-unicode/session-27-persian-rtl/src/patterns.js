'use strict';

/**
 * الگوهای جلسهٔ ۲۷: متن فارسی/عربی و RTL.
 * نیم‌فاصله، اعراب، ارقام و نشانه‌های جهت، همه کاراکتر یونیکداند.
 */
const CASES = [
  {
    name: 'واژهٔ با نیم‌فاصله',
    pattern: '\\S*\\u200c\\S*',
    flags: 'u',
    positives: ['می\u200cخواهم', 'کتاب\u200cها'],
    negatives: ['می خواهم', 'کتابها'],
    note: 'نیم‌فاصله U+200C است، نه فاصله.',
  },
  {
    name: 'اعراب',
    pattern: '[\\u064B-\\u0652]+',
    flags: '',
    positives: ['بَ', 'مُحَمَّد'],
    negatives: ['ب', 'محمد'],
    note: 'اعراب کاراکترهای جدا هستند و در شمارش طول می‌آیند.',
  },
  {
    name: 'ارقام فارسی',
    pattern: '^[۰-۹]+$',
    flags: '',
    positives: ['۱۲۳'],
    negatives: ['123', '۱۲a'],
    note: 'ارقام فارسی بازهٔ خودشان را دارند.',
  },
  {
    name: 'حروف فارسی',
    pattern: '^[یک]+$',
    flags: '',
    positives: ['یکی'],
    negatives: ['يكي', 'یک1'],
    note: 'ی و ک فارسی با ي و ك عربی دو کاراکتر جدا هستند.',
  },
  {
    name: 'کشیده',
    pattern: '\\u0640',
    flags: '',
    positives: ['ســـلام'],
    negatives: ['سلام'],
    note: 'کشیده U+0640 است و در متن تزئینی می‌آید.',
  },
  {
    name: 'نشانه‌های جهت',
    pattern: '[\\u200E\\u200F\\u202A-\\u202E]',
    flags: '',
    positives: ['\u200Fمتن', '\u202Bمتن'],
    negatives: ['متن'],
    note: 'این کاراکترها دیده نمی‌شوند، ولی در رشته هستند.',
  },
];

function hasZwnj(text) {
  return /\u200c/.test(String(text ?? ''));
}

function stripDiacritics(text) {
  return String(text ?? '').replace(/[\u064B-\u0652]/g, '');
}

function removeBidiMarks(text) {
  return String(text ?? '').replace(/[\u200E\u200F\u202A-\u202E]/g, '');
}

function countWords(text) {
  return (String(text ?? '').trim().match(/\S+/g) || []).length;
}

function hasTatweel(text) {
  return /\u0640/.test(String(text ?? ''));
}

module.exports = {
  CASES,
  hasZwnj,
  stripDiacritics,
  removeBidiMarks,
  countWords,
  hasTatweel,
};
