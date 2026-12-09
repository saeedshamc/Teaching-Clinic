'use strict';

/** خواندن فایل تنظیمات ساده. */

const LINE = /^([A-Za-z_]\w*)\s*=\s*(.*)$/;
const COMMENT = /\s*#.*$/;

function parseConfig(text) {
  const config = {};
  const invalid = [];
  for (const raw of String(text ?? '').split(/\r?\n/)) {
    const line = raw.replace(COMMENT, '').trim();
    if (line === '') continue;
    const m = LINE.exec(line);
    if (!m) {
      invalid.push(raw);
      continue;
    }
    config[m[1]] = m[2].trim();
  }
  return { config, invalid };
}

function serializeConfig(config) {
  if (!config || typeof config !== 'object') return '';
  return Object.entries(config)
    .filter(([key]) => /^[A-Za-z_]\w*$/.test(key))
    .map(([key, value]) => `${key} = ${value}`)
    .join('\n');
}

function getValue(text, key, fallback = null) {
  const { config } = parseConfig(text);
  return Object.prototype.hasOwnProperty.call(config, key) ? config[key] : fallback;
}

module.exports = { parseConfig, serializeConfig, getValue, LINE, COMMENT };
