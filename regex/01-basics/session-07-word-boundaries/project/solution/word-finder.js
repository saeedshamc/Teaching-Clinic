'use strict';

const fs = require('node:fs');
const path = require('node:path');

const escapeRegExp = (text) => String(text).replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

/**
 * رخدادهای یک کلمهٔ مستقل را پیدا می‌کند.
 * @returns {{supported:boolean, hits:Array<{index:number,line:number}>, reason:string}}
 */
function findWholeWord(text, term) {
  if (term === '') return { supported: true, hits: [], reason: '' };
  if (!/^[A-Za-z0-9_]+$/.test(term)) {
    return {
      supported: false,
      hits: [],
      reason: `«${term}» در JavaScript کاراکتر واژه نیست، پس \\b برای آن مرز نمی‌بیند`,
    };
  }
  const re = new RegExp(`\\b${escapeRegExp(term)}\\b`, 'g');
  const hits = [...text.matchAll(re)].map((m) => ({
    index: m.index,
    line: text.slice(0, m.index).split('\n').length,
  }));
  return { supported: true, hits, reason: '' };
}

function highlight(text, term) {
  if (!findWholeWord(text, term).supported) return text;
  const re = new RegExp(`\\b${escapeRegExp(term)}\\b`, 'g');
  return text.replace(re, (m) => `[${m}]`);
}

function formatReport(text, term) {
  const result = findWholeWord(text, term);
  const lines = [`=== جستجوی کلمهٔ مستقل: ${term} ===`];
  if (!result.supported) {
    lines.push(`هشدار: ${result.reason}`);
    return lines.join('\n');
  }
  lines.push(`تعداد: ${result.hits.length}`);
  const shown = text.split('\n');
  for (const line of new Set(result.hits.map((h) => h.line))) {
    lines.push(`خط ${line}: ${highlight(shown[line - 1], term)}`);
  }
  lines.push(`هشدار: ${result.hits.length === 0 ? 'رخدادی پیدا نشد' : 'هیچ'}`);
  return lines.join('\n');
}

module.exports = { findWholeWord, highlight, formatReport };

if (require.main === module) {
  const term = process.argv[2] || 'cat';
  const text = fs.readFileSync(path.join(__dirname, 'sample.txt'), 'utf8');
  console.log(formatReport(text, term));
}
