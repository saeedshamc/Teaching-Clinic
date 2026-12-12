'use strict';

/** جلسهٔ ۵۱: CSV — فیلد نقل‌قولی، نقل‌قول دوتایی و جداکنندهٔ داخل فیلد. */

const FIELD_RE = /(?:"((?:[^"]|"")*)"|([^,]*))(?:,|$)/g;
const QUOTED_HEAD = /^"((?:[^"]|"")*)"/;
const QUOTED_RE = /^"(?:[^"]|"")*"$/;
const NEEDS_QUOTE_RE = /[",\n\r]/;

function text(value) {
  return String(value ?? '');
}

function splitCSV(line) {
  let rest = text(line);
  const fields = [];
  for (;;) {
    if (rest.startsWith('"')) {
      const m = QUOTED_HEAD.exec(rest);
      if (m) {
        fields.push(m[1].replace(/""/g, '"'));
        rest = rest.slice(m[0].length);
        if (rest.startsWith(',')) {
          rest = rest.slice(1);
          continue;
        }
        if (rest === '') break;
        const comma = rest.indexOf(',');
        fields[fields.length - 1] += comma === -1 ? rest : rest.slice(0, comma);
        if (comma === -1) break;
        rest = rest.slice(comma + 1);
        continue;
      }
    }
    const comma = rest.indexOf(',');
    if (comma === -1) {
      fields.push(rest);
      break;
    }
    fields.push(rest.slice(0, comma));
    rest = rest.slice(comma + 1);
  }
  return fields;
}

function splitTSV(line) {
  return text(line).split('\t');
}

function needsQuote(value) {
  return NEEDS_QUOTE_RE.test(text(value));
}

function quoteField(value) {
  const raw = text(value);
  return needsQuote(raw) ? `"${raw.replace(/"/g, '""')}"` : raw;
}

function toCSVLine(values) {
  return values.map(quoteField).join(',');
}

function isQuoted(value) {
  return QUOTED_RE.test(text(value));
}

function columnCounts(lines) {
  return lines.map((line) => splitCSV(line).length);
}

module.exports = {
  FIELD_RE,
  QUOTED_HEAD,
  QUOTED_RE,
  NEEDS_QUOTE_RE,
  splitCSV,
  splitTSV,
  needsQuote,
  quoteField,
  toCSVLine,
  isQuoted,
  columnCounts,
};
