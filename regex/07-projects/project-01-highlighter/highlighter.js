'use strict';

/** پروژهٔ ۰۱: رنگ‌آمیزی کد با توکنایزر regex. */

const RULES = [
  ['comment', /#[^\n]*/y],
  ['string', /"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'/y],
  ['number', /\d+(?:\.\d+)?/y],
  ['keyword', /(?:if|else|while|return|let|fn)\b/y],
  ['identifier', /[A-Za-z_]\w*/y],
  ['space', /\s+/y],
  ['operator', /[+\-*/=<>!]=?/y],
  ['punct', /[()[\]{},;:.]/y],
];

const COLORS = { comment: 90, string: 32, number: 35, keyword: 36, identifier: 37, operator: 33, punct: 0, space: 0 };

function tokenize(code) {
  const tokens = [];
  let pos = 0;
  while (pos < code.length) {
    let hit = false;
    for (const [type, re] of RULES) {
      re.lastIndex = pos;
      const m = re.exec(code);
      if (m && m[0].length > 0) {
        tokens.push({ type, value: m[0], start: pos });
        pos = re.lastIndex;
        hit = true;
        break;
      }
    }
    if (hit) continue;
    const ch = code[pos];
    if (ch === '"' || ch === "'") throw new SyntaxError(`unterminated string at ${pos}`);
    throw new SyntaxError(`unexpected character ${JSON.stringify(ch)} at ${pos}`);
  }
  return tokens;
}

function highlight(code, { color = false } = {}) {
  let out = '';
  for (const token of tokenize(code)) {
    if (!color || token.type === 'space') out += token.value;
    else out += `\x1b[${COLORS[token.type]}m${token.value}\x1b[0m`;
  }
  return out;
}

function summary(code) {
  const counts = {};
  for (const token of tokenize(code)) {
    if (token.type === 'space') continue;
    counts[token.type] = (counts[token.type] || 0) + 1;
  }
  return counts;
}

if (require.main === module) {
  const sample = 'let total = 42 + x1 # جمع ساده\nif total > 10.5 { print("big \\"one\\"") }';
  for (const token of tokenize(sample)) {
    if (token.type !== 'space') console.log(`${String(token.start).padStart(3)} ${token.type.padEnd(10)} ${JSON.stringify(token.value)}`);
  }
  console.log('---');
  console.log(highlight(sample));
  console.log('---');
  console.log(JSON.stringify(summary(sample)));
}

module.exports = { tokenize, highlight, summary, COLORS };
