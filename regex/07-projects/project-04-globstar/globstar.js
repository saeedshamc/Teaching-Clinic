'use strict';

/** پروژهٔ ۰۴: تبدیل glob به regex با قاعده‌های شبیه gitignore. */

function escapeLiteral(ch) {
  return /[.*+?^${}()|[\]\\]/.test(ch) ? `\\${ch}` : ch;
}

function translateClass(pattern, start) {
  let end = start + 1;
  if (pattern[end] === '!' || pattern[end] === '^') end += 1;
  if (pattern[end] === ']') end += 1;
  while (end < pattern.length && pattern[end] !== ']') end += 1;
  if (end >= pattern.length) throw new SyntaxError(`unclosed class in ${pattern}`);
  let body = pattern.slice(start + 1, end);
  if (body.startsWith('!')) body = `^${body.slice(1)}`;
  return { source: `[${body}]`, next: end + 1 };
}

function translate(pattern) {
  let source = String(pattern);
  const negated = source.startsWith('!');
  if (negated) source = source.slice(1);

  const dirOnly = source.endsWith('/');
  if (dirOnly) source = source.slice(0, -1);

  const anchored = source.startsWith('/') || source.slice(0, -1).includes('/');
  if (source.startsWith('/')) source = source.slice(1);

  let out = '';
  let i = 0;
  while (i < source.length) {
    const ch = source[i];
    if (ch === '*') {
      if (source[i + 1] === '*') {
        i += 2;
        if (source[i] === '/') {
          i += 1;
          out += '(?:.*/)?';
        } else {
          out += '.*';
        }
      } else {
        i += 1;
        out += '[^/]*';
      }
    } else if (ch === '?') {
      i += 1;
      out += '[^/]';
    } else if (ch === '[') {
      const cls = translateClass(source, i);
      out += cls.source;
      i = cls.next;
    } else if (ch === '\\' && i + 1 < source.length) {
      out += escapeLiteral(source[i + 1]);
      i += 2;
    } else {
      out += escapeLiteral(ch);
      i += 1;
    }
  }

  const prefix = anchored ? '^' : '(?:^|/)';
  return { re: new RegExp(prefix + out + '$'), negated, dirOnly, anchored };
}

function compileRules(lines) {
  return lines
    .map((line) => line.trim())
    .filter((line) => line.length > 0 && !line.startsWith('#'))
    .map(translate);
}

function matches(rules, path, isDir = false) {
  const clean = String(path).replace(/^\.\//, '').replace(/\/+$/, '');
  let ignored = false;
  for (const rule of rules) {
    if (rule.dirOnly && !isDir) continue;
    if (rule.re.test(clean)) ignored = !rule.negated;
  }
  return ignored;
}

function filterPaths(rules, paths) {
  return paths.filter((item) => {
    const isDir = typeof item === 'object';
    return !matches(rules, isDir ? item.path : item, isDir ? item.dir : false);
  });
}

if (require.main === module) {
  const rules = compileRules(['*.log', '!keep.log', 'build/', '/dist', 'src/**/*.js', 'src/*.tmp']);
  const paths = [
    'a.log',
    'nested/b.log',
    'keep.log',
    'build',
    { path: 'build', dir: true },
    'dist/x.js',
    'src/x.js',
    'src/deep/y/z.js',
    'src/a.tmp',
    'src/deep/b.tmp',
  ];
  for (const item of paths) {
    const isDir = typeof item === 'object';
    const path = isDir ? item.path : item;
    const ignored = matches(rules, path, isDir ? item.dir : false);
    console.log(`${path.padEnd(18)} ${isDir ? 'dir ' : 'file'} ${ignored ? 'ignored' : '-'}`);
  }
  console.log('---');
  console.log(JSON.stringify(filterPaths(rules, paths)));
}

module.exports = { translate, compileRules, matches, filterPaths };
