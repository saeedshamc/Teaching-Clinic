'use strict';

/** پروژهٔ ۱۶: جدا کردن دستورهای SQL با احترام به نقل‌قول، کامنت و $$. */

const DOLLAR_START = /^\$[A-Za-z_][A-Za-z0-9_]*\$|^\$\$/;

function splitSql(text) {
  const source = String(text);
  const statements = [];
  let current = '';
  let i = 0;

  const push = () => {
    const trimmed = current.trim();
    if (trimmed !== '') statements.push(trimmed);
    current = '';
  };

  while (i < source.length) {
    const ch = source[i];
    const next = source[i + 1];

    if (ch === "'") {
      current += ch;
      i += 1;
      while (i < source.length) {
        const c = source[i];
        current += c;
        if (c === "'") {
          if (source[i + 1] === "'") {
            current += source[i + 1];
            i += 2;
            continue;
          }
          i += 1;
          break;
        }
        i += 1;
      }
      continue;
    }

    if (ch === '"') {
      current += ch;
      i += 1;
      while (i < source.length) {
        const c = source[i];
        current += c;
        if (c === '"') {
          if (source[i + 1] === '"') {
            current += source[i + 1];
            i += 2;
            continue;
          }
          i += 1;
          break;
        }
        i += 1;
      }
      continue;
    }

    if (ch === '-' && next === '-') {
      while (i < source.length && source[i] !== '\n') {
        current += source[i];
        i += 1;
      }
      continue;
    }

    if (ch === '/' && next === '*') {
      current += '/*';
      i += 2;
      while (i < source.length) {
        if (source[i] === '*' && source[i + 1] === '/') {
          current += '*/';
          i += 2;
          break;
        }
        current += source[i];
        i += 1;
      }
      continue;
    }

    if (ch === '$') {
      const tagMatch = DOLLAR_START.exec(source.slice(i));
      if (tagMatch) {
        const tag = tagMatch[0];
        const close = source.indexOf(tag, i + tag.length);
        if (close !== -1) {
          current += source.slice(i, close + tag.length);
          i = close + tag.length;
          continue;
        }
      }
    }

    if (ch === ';') {
      push();
      i += 1;
      continue;
    }

    current += ch;
    i += 1;
  }

  push();
  return statements;
}

if (require.main === module) {
  const sql = [
    "-- first query; with semicolon in comment",
    "SELECT 'a;b' AS txt, \"col;name\" FROM t WHERE x = 1;",
    "/* block; comment */ INSERT INTO t VALUES ('it''s ok');",
    'CREATE FUNCTION f() RETURNS void AS $fn$ BEGIN PERFORM 1; END; $fn$ LANGUAGE plpgsql;',
    'SELECT 1',
  ].join('\n');

  const parts = splitSql(sql);
  console.log(`count → ${parts.length}`);
  parts.forEach((part, index) => {
    console.log(`--- ${index + 1} ---`);
    console.log(part);
  });
}

module.exports = { splitSql };
