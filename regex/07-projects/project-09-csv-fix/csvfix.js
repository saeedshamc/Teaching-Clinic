'use strict';

/** پروژهٔ ۰۹: ترمیم CSV شکسته: نقل‌قول، خط تیره‌دار، تعداد ستون. */

function quoteCount(text) {
  return (text.match(/"/g) || []).length;
}

function joinRecords(text, fixes) {
  const lines = String(text).replace(/\r\n?/g, '\n').split('\n');
  const records = [];
  let pending = null;
  let startLine = 0;

  lines.forEach((line, index) => {
    const lineNo = index + 1;
    if (pending === null) {
      pending = line;
      startLine = lineNo;
    } else {
      pending += `\n${line}`;
      fixes.push(`line ${startLine}: unclosed quote joined with next line`);
    }
    if (quoteCount(pending) % 2 === 0) {
      records.push({ text: pending, line: startLine });
      pending = null;
    }
  });

  if (pending !== null) {
    records.push({ text: pending, line: startLine });
    fixes.push(`line ${startLine}: unclosed quote at end of input`);
  }
  return records;
}

function parseRecord(text, lineNo, fixes) {
  const fields = [];
  const n = text.length;
  let i = 0;

  for (;;) {
    const start = i;
    while (i < n && (text[i] === ' ' || text[i] === '\t')) i += 1;

    if (i < n && text[i] === '"') {
      i += 1;
      let value = '';
      let closed = false;
      while (i < n) {
        const ch = text[i];
        if (ch === '"') {
          if (text[i + 1] === '"') {
            value += '"';
            i += 2;
            continue;
          }
          let j = i + 1;
          while (j < n && text[j] !== ',') j += 1;
          const rest = text.slice(i + 1, j);
          if (!rest.includes('"')) {
            closed = true;
            i += 1;
            break;
          }
          value += '"';
          fixes.push(`line ${lineNo}: stray quote inside quoted field`);
          i += 1;
          continue;
        }
        value += ch;
        i += 1;
      }
      if (!closed) fixes.push(`line ${lineNo}: unclosed quote in field`);
      while (i < n && (text[i] === ' ' || text[i] === '\t')) i += 1;
      if (i < n && text[i] !== ',') {
        let trailing = '';
        while (i < n && text[i] !== ',') {
          trailing += text[i];
          i += 1;
        }
        const trimmed = trailing.trim();
        if (trimmed) {
          value += value ? ` ${trimmed}` : trimmed;
          fixes.push(`line ${lineNo}: text after closing quote`);
        }
      }
      fields.push(value);
    } else {
      i = start;
      let value = '';
      while (i < n && text[i] !== ',') {
        value += text[i];
        i += 1;
      }
      const trimmed = value.trim();
      if (trimmed !== value) fixes.push(`line ${lineNo}: trimmed spaces around field`);
      fields.push(trimmed);
    }

    if (i < n && text[i] === ',') {
      i += 1;
      continue;
    }
    break;
  }
  return fields;
}

function formatField(field) {
  const needsQuote = /[",\n]/.test(field) || /^[ \t]|[ \t]$/.test(field);
  if (!needsQuote) return field;
  return `"${field.replace(/"/g, '""')}"`;
}

function formatRow(row) {
  return row.map(formatField).join(',');
}

function fixCsv(text, { columns = null } = {}) {
  const fixes = [];
  const records = joinRecords(text, fixes);
  const rows = [];

  for (const record of records) {
    if (record.text.trim() === '') continue;
    rows.push({ row: parseRecord(record.text, record.line, fixes), line: record.line });
  }

  for (const item of rows) {
    if (!columns) continue;
    if (item.row.length > columns) {
      const extra = item.row.splice(columns - 1);
      item.row.push(extra.join(','));
      fixes.push(`line ${item.line}: merged ${extra.length} extra fields`);
    } else if (item.row.length < columns) {
      const missing = columns - item.row.length;
      for (let k = 0; k < missing; k += 1) item.row.push('');
      fixes.push(`line ${item.line}: padded ${missing} missing fields`);
    }
  }

  const csv = rows.map((item) => formatRow(item.row)).join('\n');
  return { csv, rows: rows.map((item) => item.row), fixes };
}

if (require.main === module) {
  const sample = [
    'id,name,city',
    '1,Ali,Tehran',
    '2,"Reza, Jr",Shiraz',
    '3,"line one',
    'line two",Isfahan',
    '4,"say "hi" now",Tabriz',
    '5,"extra text" here,Kish',
    '6,Short',
  ].join('\r\n');

  const result = fixCsv(sample, { columns: 3 });
  console.log('--- csv ---');
  console.log(result.csv);
  console.log('--- fixes ---');
  for (const fix of result.fixes) console.log(fix);
}

module.exports = { fixCsv, parseRecord, formatField, formatRow };
