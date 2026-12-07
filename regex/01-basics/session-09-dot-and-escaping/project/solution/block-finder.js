'use strict';

const fs = require('node:fs');
const path = require('node:path');

const SPECIAL = new Set(['.', '^', '$', '*', '+', '?', '{', '}', '[', ']', '|', '(', ')', '\\']);

/** متن خام (حتی چندخطی) را به الگوی متنی تبدیل می‌کند. */
function textToPattern(text) {
  let out = '';
  for (const ch of String(text)) {
    if (ch === '\n') out += '\\n';
    else if (ch === '\r') out += '\\r';
    else if (ch === '\t') out += '\\t';
    else if (SPECIAL.has(ch)) out += `\\${ch}`;
    else out += ch;
  }
  return out;
}

function findBlocks(text, block) {
  if (block === '') return { pattern: '', hits: [] };
  const pattern = textToPattern(block);
  const re = new RegExp(pattern, 'g');
  const hits = [...text.matchAll(re)].map((m) => ({
    index: m.index,
    line: text.slice(0, m.index).split('\n').length,
  }));
  return { pattern, hits };
}

function formatReport(block, result) {
  const lines = ['=== جستجوی بلوک ===', `بلوک: ${JSON.stringify(block)}`, `الگو: ${result.pattern}`];
  lines.push(`تعداد رخداد: ${result.hits.length}`);
  for (const hit of result.hits) lines.push(`خط ${hit.line}`);
  return lines.join('\n');
}

module.exports = { textToPattern, findBlocks, formatReport };

if (require.main === module) {
  const block = process.argv[2] || 'BEGIN\nمحتوا (نسخهٔ 1)\nEND';
  const text = fs.readFileSync(path.join(__dirname, 'sample.txt'), 'utf8');
  console.log(formatReport(block, findBlocks(text, block)));
}
