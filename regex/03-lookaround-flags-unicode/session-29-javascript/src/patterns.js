'use strict';

/**
 * الگوهای جلسهٔ ۲۹: موتور و API جاوااسکریپت.
 * تمرکز روی رفتار RegExp است: lastIndex، g، y، matchAll و replace.
 */
const CASES = [
  {
    name: 'رقم‌ها',
    pattern: '\\d+',
    flags: 'g',
    positives: ['a1b2'],
    negatives: ['ab'],
    note: 'با g، exec حالت دارد و lastIndex جلو می‌رود.',
  },
  {
    name: 'سرخط مارک‌داون',
    pattern: '^[ \\t]*#+[ \\t]*(.+)$',
    flags: 'gm',
    positives: ['# Title', 'x\n## Sub'],
    negatives: ['Title'],
    note: 'm برای هر خط، g برای همهٔ سرخط‌ها.',
  },
  {
    name: 'جفت کلید و مقدار',
    pattern: '(\\w+)=(\\w+)',
    flags: 'g',
    positives: ['a=1', 'x=1 y=2'],
    negatives: ['a=', '=1'],
    note: 'دو گروه، دو ستون.',
  },
  {
    name: 'گروه نام‌دار',
    pattern: '(?<key>\\w+):(?<value>\\d+)',
    flags: 'g',
    positives: ['x:1'],
    negatives: ['x:'],
    note: 'match.groups نام گروه را می‌دهد.',
  },
  {
    name: 'حرف تکراری',
    pattern: '(\\w)\\1',
    flags: 'g',
    positives: ['summer', 'a11b'],
    negatives: ['sumer'],
    note: 'backreference عددی.',
  },
  {
    name: 'فهرست با کاما',
    pattern: '^\\w+(?:,\\w+)*$',
    flags: '',
    positives: ['a', 'a,b,c'],
    negatives: ['a,', ',a'],
    note: 'گروه غیرگرفتن برای تکرار الگو.',
  },
];

function text(value) {
  return String(value ?? '');
}

/** همهٔ تطابق‌ها با matchAll؛ flag g اجباری است. */
function allMatches(pattern, flags, value) {
  const re = new RegExp(pattern, flags.includes('g') ? flags : `${flags}g`);
  return Array.from(text(value).matchAll(re), (m) => m[0]);
}

function numbers(value) {
  return text(value).match(/\d+/g) || [];
}

/** سرخط‌ها با گروه نام‌دار. */
function headings(markdown) {
  return Array.from(text(markdown).matchAll(/^[ \t]*#+[ \t]*(?<title>.+)$/gm), (m) => m.groups.title);
}

/** جفت‌های کلید و مقدار. */
function pairs(value) {
  return Array.from(text(value).matchAll(/(\w+)=(\w+)/g), (m) => ({ key: m[1], value: m[2] }));
}

/** جایگزینی اولی و همه، برای نشان دادن نقش g. */
function replaceA(value) {
  const source = text(value);
  return { first: source.replace(/a/, '-'), all: source.replace(/a/g, '-') };
}

/** حرف تکراری پشت سر هم. */
function doubled(value) {
  return text(value).match(/(\w)\1/g) || [];
}

module.exports = {
  CASES,
  allMatches,
  numbers,
  headings,
  pairs,
  replaceA,
  doubled,
};
