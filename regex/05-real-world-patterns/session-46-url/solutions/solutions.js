'use strict';

const { URL_RE, EXTRACT, isValid, extract, parse, stripTracking, normalize, isRelative } = require('../src/url');

function hostOf(value) {
  const parts = parse(value);
  return parts ? parts.host : null;
}

function dedupe(urls) {
  const seen = new Set();
  const out = [];
  for (const url of urls) {
    const key = normalize(stripTracking(url));
    if (!seen.has(key)) {
      seen.add(key);
      out.push(key);
    }
  }
  return out;
}

module.exports = { URL_RE, EXTRACT, isValid, extract, parse, stripTracking, normalize, isRelative, hostOf, dedupe };
