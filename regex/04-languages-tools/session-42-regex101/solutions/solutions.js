'use strict';

const { explain, summary, flavorSupport } = require('../src/explain');

function features(pattern) {
  const tokens = explain(pattern);
  return [...new Set(tokens.map((t) => t.type))].sort();
}

function supportTable(patterns) {
  const table = {};
  for (const [name, pattern] of Object.entries(patterns)) {
    table[name] = flavorSupport(pattern).js;
  }
  return table;
}

module.exports = { explain, summary, features, supportTable };
