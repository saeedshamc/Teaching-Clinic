'use strict';

const fs = require('node:fs');
const path = require('node:path');

const STARTS_WITH_GET = /^GET /;
const ENDS_WITH_200 = /200$/;
const BLANK_LINE = /^$/;

/** شمارهٔ خطوطی که الگو (بدون فلگ m) روی خود خط match می‌کند. */
function linesMatching(lines, re) {
  const out = [];
  lines.forEach((line, i) => {
    if (re.test(line)) out.push(i + 1);
  });
  return out;
}

function analyze(text) {
  const lines = text.replace(/\n$/, '').split('\n');
  return {
    total: lines.length,
    getLines: linesMatching(lines, STARTS_WITH_GET),
    okLines: linesMatching(lines, ENDS_WITH_200),
    blankLines: linesMatching(lines, BLANK_LINE),
  };
}

function formatReport(result) {
  const list = (numbers) => (numbers.length === 0 ? 'هیچ' : numbers.map((n) => `خط ${n}`).join('، '));
  return [
    '=== تحلیل خطی ===',
    `خطوط کل: ${result.total}`,
    `GET: ${list(result.getLines)}`,
    `پایان با 200: ${list(result.okLines)}`,
    `خطوط خالی: ${list(result.blankLines)}`,
  ].join('\n');
}

module.exports = { analyze, formatReport };

if (require.main === module) {
  const text = fs.readFileSync(path.join(__dirname, 'sample.txt'), 'utf8');
  console.log(formatReport(analyze(text)));
}
