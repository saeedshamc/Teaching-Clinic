'use strict';

const { CASES, runCase, runMatrix, docRow, docTable, legacyPatterns } = require('../src/spec');

function strictMatrix(cases, flags = '') {
  const matrix = runMatrix(cases, flags);
  return { ...matrix, ok: matrix.failed === 0 };
}

function failingCases(cases, flags = '') {
  return runMatrix(cases, flags).results.filter((r) => r.failures.length > 0);
}

function docFor(name) {
  const item = CASES.find((c) => c.name === name);
  return item ? docRow(item) : null;
}

module.exports = { runCase, runMatrix, strictMatrix, failingCases, docRow, docTable, docFor, legacyPatterns };
