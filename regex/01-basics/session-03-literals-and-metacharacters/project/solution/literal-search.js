'use strict';

const fs = require('node:fs');
const path = require('node:path');

/** عبارتی که کاربر نوشته را به الگوی امن تبدیل می‌کند. */
function toLiteralPattern(query) {
  return String(query).replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

/**
 * جستجوی متنی.
 * @returns {{count:number, hits:Array<{index:number,line:number}>}}
 */
function literalSearch(text, query) {
  if (query === '') return { count: 0, hits: [] };
  const re = new RegExp(toLiteralPattern(query), 'g');
  const hits = [];
  for (const m of text.matchAll(re)) {
    const line = text.slice(0, m.index).split('\n').length;
    hits.push({ index: m.index, line });
  }
  return { count: hits.length, hits };
}

/** خطوطی که match دارند را با براکت نشان می‌دهد. */
function highlightLines(text, query) {
  if (query === '') return [];
  const re = new RegExp(toLiteralPattern(query), 'g');
  const out = [];
  text.split('\n').forEach((line, i) => {
    if (re.test(line)) {
      out.push({ line: i + 1, text: line.replace(re, (m) => `[${m}]`) });
    }
    re.lastIndex = 0;
  });
  return out;
}

function main(argv) {
  const query = argv[2];
  if (!query) {
    console.error('استفاده: node literal-search.js "عبارت"');
    return 2;
  }
  const text = fs.readFileSync(path.join(__dirname, 'sample.txt'), 'utf8');
  const { count } = literalSearch(text, query);
  console.log(`عبارت: ${JSON.stringify(query)}`);
  console.log(`تعداد: ${count}`);
  for (const row of highlightLines(text, query)) {
    console.log(`خط ${row.line}: ${row.text}`);
  }
  return count > 0 ? 0 : 1;
}

module.exports = { toLiteralPattern, literalSearch, highlightLines };

if (require.main === module) {
  process.exitCode = main(process.argv);
}
