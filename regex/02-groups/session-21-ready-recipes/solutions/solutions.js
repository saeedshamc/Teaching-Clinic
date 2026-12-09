'use strict';

/** پاسخ تمرین‌های جلسهٔ ۲۱. */

function trimText(text) {
  return String(text ?? '').replace(/^\s+|\s+$/g, '');
}

function splitCsv(text) {
  return String(text ?? '').split(/\s*,\s*/);
}

function parseKeyValue(text) {
  const m = /^([A-Za-z_]\w*)\s*=\s*(.*)$/.exec(trimText(text));
  return m ? { key: m[1], value: m[2].replace(/\s+$/, '') } : null;
}

function findQuoted(text) {
  const found = String(text ?? '').match(/"[^"]*"/g) || [];
  return found.map((s) => s.slice(1, -1));
}

function stripComments(text) {
  return String(text ?? '')
    .split(/\r?\n/)
    .map((line) => line.replace(/\s*#.*$/, '').replace(/\s+$/, ''))
    .filter((line) => line !== '');
}

function removeBlankLines(text) {
  return String(text ?? '')
    .split(/\r?\n/)
    .filter((line) => !/^\s*$/.test(line));
}

function countWords(text) {
  const words = String(text ?? '').match(/\b\w+\b/g);
  return words ? words.length : 0;
}

/** محتوای اولین <b>…</b>؛ کلاس نقیض از حریصی جلوگیری می‌کند. */
function firstBoldContent(text) {
  const m = /<b>([^<]*)<\/b>/.exec(String(text ?? ''));
  return m ? m[1] : null;
}

module.exports = {
  trimText,
  splitCsv,
  parseKeyValue,
  findQuoted,
  stripComments,
  removeBlankLines,
  countWords,
  firstBoldContent,
};
