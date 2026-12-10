'use strict';

/** خوانندهٔ فایل خواص. */

function text(value) {
  return String(value ?? '');
}

function parse(value) {
  const lines = text(value).split(/\r?\n/);
  const entries = [];
  lines.forEach((line, index) => {
    const clean = line.replace(/#.*$/, '').trim();
    if (clean === '') return;
    const m = /^(?<key>[\w.-]+)\s*=\s*(?<value>.*)$/.exec(clean);
    if (m) {
      entries.push({ key: m.groups.key, value: m.groups.value.trim(), line: index + 1 });
    }
  });
  return entries;
}

function getValue(input, key) {
  const found = parse(input).find((entry) => entry.key === key);
  return found ? found.value : null;
}

function stripComments(input) {
  return text(input).replace(/#.*$/gm, '');
}

function isKey(value) {
  return /^[\w.-]+$/.test(text(value));
}

function unquote(value) {
  const m = /^(["'])(?<body>.*)\1$/.exec(text(value));
  return m ? m.groups.body : text(value);
}

function summary(input) {
  const entries = parse(input);
  return { count: entries.length, keys: entries.map((entry) => entry.key) };
}

module.exports = { parse, getValue, stripComments, isKey, unquote, summary };
