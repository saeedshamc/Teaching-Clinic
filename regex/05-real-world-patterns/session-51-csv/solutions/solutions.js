'use strict';

const base = require('../src/csv_tools');

const { splitCSV, toCSVLine, columnCounts, quoteField } = base;

function parse(text) {
  return String(text ?? '')
    .replace(/\r\n?/g, '\n')
    .split('\n')
    .filter((line) => line !== '')
    .map(splitCSV);
}

function validate(rows) {
  if (!rows.length) return { ok: true, width: 0, badRows: [] };
  const width = rows[0].length;
  const badRows = [];
  rows.forEach((row, index) => {
    if (row.length !== width) badRows.push(index);
  });
  return { ok: badRows.length === 0, width, badRows };
}

function toCSV(rows) {
  return rows.map(toCSVLine).join('\n');
}

function delimiterOf(line) {
  const raw = String(line ?? '');
  if (raw.includes('\t')) return '\t';
  if (raw.includes(';') && !raw.includes(',')) return ';';
  return ',';
}

function fixedWidth(rows) {
  const { width } = validate(rows);
  return rows.map((row) => {
    const copy = row.slice(0, width);
    while (copy.length < width) copy.push('');
    return copy;
  });
}

function stats(rows) {
  const { width } = validate(rows);
  return { rows: rows.length, width, emptyCells: rows.flat().filter((cell) => cell === '').length };
}

module.exports = { ...base, parse, validate, toCSV, delimiterOf, fixedWidth, stats, quoteField, columnCounts };
