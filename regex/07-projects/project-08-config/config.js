'use strict';

/** پروژهٔ ۰۸: پارسر INI و کلید-مقدار با نقل‌قول و درج ${key}. */

const SECTION_RE = /^\[([A-Za-z0-9_.-]+)\]$/;
const KEY_RE = /^([A-Za-z_][A-Za-z0-9_.-]*)\s*[:=]\s*(.*)$/;
const DOUBLE_RE = /^"((?:[^"\\]|\\.)*)"$/;
const SINGLE_RE = /^'([^']*)'$/;
const INLINE_COMMENT = /\s+[;#].*$/;
const VAR_RE = /\$\{([A-Za-z_][A-Za-z0-9_.-]*)\}/g;

function unescapeDouble(text) {
  return text.replace(/\\(.)/g, (_, ch) => {
    if (ch === 'n') return '\n';
    if (ch === 't') return '\t';
    return ch;
  });
}

function cleanValue(raw) {
  const text = raw.trim();
  if (text.startsWith('"')) {
    const match = DOUBLE_RE.exec(text);
    if (!match) return { error: 'unterminated quote' };
    return { value: unescapeDouble(match[1]) };
  }
  if (text.startsWith("'")) {
    const match = SINGLE_RE.exec(text);
    if (!match) return { error: 'unterminated quote' };
    return { value: match[1] };
  }
  return { value: text.replace(INLINE_COMMENT, '').trim() };
}

function interpolate(data) {
  const change = (section, lookup) => {
    let value = data[section][key];
    for (let pass = 0; pass < 10; pass += 1) {
      const next = value.replace(VAR_RE, (whole, name) => lookup(name));
      if (next === value) break;
      value = next;
    }
    data[section][key] = value;
  };
  let key;
  for (const section of Object.keys(data)) {
    for (key of Object.keys(data[section])) {
      const lookup = (name) => {
        if (Object.prototype.hasOwnProperty.call(data[section], name)) return data[section][name];
        if (Object.prototype.hasOwnProperty.call(data.default, name)) return data.default[name];
        return `\${${name}}`;
      };
      change(section, lookup);
    }
  }
  return data;
}

function parseConfig(text, { interpolate: doInterpolate = true } = {}) {
  const data = {};
  const errors = [];
  let section = 'default';
  data[section] = {};

  const lines = String(text).split(/\r?\n/);
  lines.forEach((rawLine, index) => {
    const lineNo = index + 1;
    const line = rawLine.trim();
    if (line === '' || line.startsWith(';') || line.startsWith('#')) return;

    if (line.startsWith('[')) {
      const match = SECTION_RE.exec(line);
      if (!match) {
        errors.push({ line: lineNo, message: 'bad section header' });
        return;
      }
      section = match[1];
      if (!Object.prototype.hasOwnProperty.call(data, section)) data[section] = {};
      return;
    }

    const match = KEY_RE.exec(line);
    if (!match) {
      errors.push({ line: lineNo, message: 'bad line' });
      return;
    }
    const clean = cleanValue(match[2]);
    if (clean.error) {
      errors.push({ line: lineNo, message: clean.error });
      return;
    }
    data[section][match[1]] = clean.value;
  });

  if (doInterpolate) interpolate(data);
  return { data, errors };
}

if (require.main === module) {
  const sample = [
    '; app config',
    'name = demo ; inline comment',
    'mode = "a # b"',
    'greeting = "hello\\nworld"',
    'path = \'C:\\temp\'',
    '[db]',
    'host = localhost',
    'port: 5432',
    'dsn = postgres://${host}:${port}/${name}',
    'bad line without separator',
    '[broken',
  ].join('\n');

  const { data, errors } = parseConfig(sample);
  console.log(JSON.stringify(data, null, 2));
  console.log('--- errors ---');
  for (const err of errors) console.log(`line ${err.line}: ${err.message}`);
}

module.exports = { parseConfig, cleanValue, interpolate };
