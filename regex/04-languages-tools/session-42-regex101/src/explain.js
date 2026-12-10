'use strict';

/** جلسهٔ ۴۲: توضیح الگو و بررسی پشتیبانی flavor. */

const SUPPORT_PROBES = {
  lookahead: 'a(?=b)',
  lookbehind: '(?<=a)b',
  named: '(?<w>a)',
  backreference: '(a)\\1',
  possessive: 'a++',
  atomic: '(?>a)',
  inline_verbose: '(?x) a',
  inline_flags: '(?i) a',
  unicode_prop: '\\p{L}',
  unicode_digit: '\\d',
};

function explain(pattern) {
  const tokens = [];
  const src = String(pattern ?? '');
  let i = 0;
  const push = (type, value) => tokens.push({ type, value });
  while (i < src.length) {
    const ch = src[i];
    if (ch === '\\') {
      const pair = src.slice(i, i + 2);
      const next = src[i + 1];
      push('class', pair);
      i += 2;
      if (next === 'p' || next === 'P') {
        const close = src.indexOf('}', i);
        if (close !== -1) {
          tokens[tokens.length - 1].value = src.slice(i - 2, close + 1);
          i = close + 1;
        }
      }
      continue;
    }
    if (ch === '[') {
      const close = src.indexOf(']', i + 1);
      const end = close === -1 ? src.length : close + 1;
      push('class', src.slice(i, end));
      i = end;
      continue;
    }
    if (ch === '(') {
      let prefix = '';
      if (src.startsWith('(?:', i)) prefix = '(?:';
      else if (src.startsWith('(?=', i) || src.startsWith('(?!', i)) prefix = src.slice(i, i + 3);
      else if (src.startsWith('(?<=', i) || src.startsWith('(?<!', i)) prefix = src.slice(i, i + 4);
      else if (src.startsWith('(?<', i)) prefix = src.slice(i, src.indexOf('>', i) + 1);
      else if (src.startsWith('(?P<', i)) prefix = src.slice(i, src.indexOf('>', i) + 1);
      else if (src.startsWith('(?', i)) prefix = src.slice(i, src.indexOf(')', i) + 1);
      else prefix = '(';
      push('group', prefix);
      i += prefix.length;
      continue;
    }
    if (ch === '*' || ch === '+' || ch === '?' || (ch === '{' && /\{\d+(,\d*)?\}/.test(src.slice(i)))) {
      if (ch === '{') {
        const match = /\{\d+(,\d*)?\}/.exec(src.slice(i));
        push('quantifier', match[0]);
        i += match[0].length;
      } else {
        let value = ch;
        if (src[i + 1] === '?' || src[i + 1] === '+') {
          value += src[i + 1];
          i += 1;
        }
        push('quantifier', value);
        i += 1;
      }
      continue;
    }
    if (ch === '^' || ch === '$') {
      push('anchor', ch);
      i += 1;
      continue;
    }
    if (ch === ')') {
      push('group-close', ch);
      i += 1;
      continue;
    }
    if (ch === '|') {
      push('alternation', ch);
      i += 1;
      continue;
    }
    if (ch === '.') {
      push('dot', ch);
      i += 1;
      continue;
    }
    push('literal', ch);
    i += 1;
  }
  return tokens;
}

function flavorSupport(pattern) {
  let js = true;
  try {
    new RegExp(pattern);
  } catch {
    js = false;
  }
  return { js, python: null };
}

function summary(pattern) {
  const tokens = explain(pattern);
  const counts = {};
  for (const token of tokens) {
    counts[token.type] = (counts[token.type] || 0) + 1;
  }
  return { tokens: tokens.length, counts };
}

module.exports = { SUPPORT_PROBES, explain, summary, flavorSupport };
