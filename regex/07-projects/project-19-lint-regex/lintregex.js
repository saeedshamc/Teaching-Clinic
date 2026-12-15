'use strict';

/** پروژهٔ ۱۹: بازرس الگوی regex: خطای ساخت، کمین backtracking و خطرهای رایج. */

const NESTED_QUANTIFIER = /\([^()]*[+*][^()]*\)\s*[+*{]/;
const VALID_BRACE = /^\{[0-9]+(?:,[0-9]*)?\}/;

function scanClasses(source) {
  const reports = [];
  let i = 0;
  while (i < source.length) {
    const ch = source[i];
    if (ch === '\\') {
      i += 2;
      continue;
    }
    if (ch === '[') {
      let j = i + 1;
      if (source[j] === '^') j += 1;
      if (source[j] === ']') j += 1;
      const start = j;
      const seen = new Map();
      while (j < source.length && source[j] !== ']') {
        if (source[j] === '\\') {
          j += 2;
          continue;
        }
        const literal = source[j];
        const prev = source[j - 1];
        const next = source[j + 1];
        if (literal !== '-' && prev !== '-' && next !== '-') {
          if (seen.has(literal)) {
            reports.push({ rule: 'duplicate-class-char', message: `duplicate character "${literal}" in character class` });
          } else {
            seen.set(literal, j);
          }
        }
        j += 1;
      }
      i = j + 1;
      continue;
    }
    if (ch === '.') {
      reports.push({ rule: 'dot-any', message: 'dot matches any character; use \\. for a literal dot' });
      i += 1;
      continue;
    }
    if (ch === '{') {
      const rest = source.slice(i);
      if (!VALID_BRACE.test(rest)) {
        reports.push({ rule: 'bad-brace', message: 'brace is not a valid quantifier; escape it as \\{' });
      }
      i += 1;
      continue;
    }
    i += 1;
  }
  return reports;
}

function lintPattern(pattern, flags = '') {
  const source = String(pattern);
  try {
    new RegExp(source, flags);
  } catch (err) {
    return [{ rule: 'syntax', message: `invalid regex: ${err.message}` }];
  }

  const issues = [];
  if (NESTED_QUANTIFIER.test(source)) {
    issues.push({ rule: 'nested-quantifier', message: 'nested quantifier can cause catastrophic backtracking' });
  }
  if (!source.startsWith('^')) {
    issues.push({ rule: 'unanchored', message: 'pattern has no start anchor ^' });
  }
  issues.push(...scanClasses(source));
  return issues;
}

if (require.main === module) {
  const patterns = [
    '^[a-z]+$',
    '^([a-z]+)+$',
    '\\d+\\.\\d+',
    '^[a-z0-9\\.]+\.js$',
    '^[a-z0-9\\.]+\\{2\\}$',
    '^[a-z]{2,4}{x$',
    '([a-z',
  ];
  for (const pattern of patterns) {
    const issues = lintPattern(pattern);
    console.log(`${JSON.stringify(pattern)} → ${issues.length} issue(s)`);
    for (const issue of issues) console.log(`  ${issue.rule}: ${issue.message}`);
  }
}

module.exports = { lintPattern };
