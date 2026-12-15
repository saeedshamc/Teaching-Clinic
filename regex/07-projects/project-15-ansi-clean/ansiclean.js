'use strict';

/** پروژهٔ ۱۵: پاک‌سازی رنگ و کد ترمینال (ANSI). */

const CSI = /\x1b\[[0-?]*[ -/]*[@-~]/g;
const OSC = /\x1b\][^\x07\x1b]*(?:\x07|\x1b\\)/g;
const ESC = /\x1b[@-Z\\-_]/g;

function stripAnsi(text) {
  return String(text).replace(OSC, '').replace(CSI, '').replace(ESC, '');
}

function hasAnsi(text) {
  OSC.lastIndex = 0;
  CSI.lastIndex = 0;
  ESC.lastIndex = 0;
  return OSC.test(text) || CSI.test(text) || ESC.test(text);
}

function visibleWidth(text) {
  return stripAnsi(text).length;
}

function padEndVisible(text, width) {
  const gap = width - visibleWidth(text);
  return gap > 0 ? text + ' '.repeat(gap) : text;
}

if (require.main === module) {
  const colored = '\x1b[1;31merror\x1b[0m: bad \x1b[33mvalue\x1b[0m';
  const link = '\x1b]8;;https://example.com\x07click\x1b]8;;\x07 here';
  const plain = 'no colors here';

  console.log(`raw      → ${JSON.stringify(colored)}`);
  console.log(`clean    → ${JSON.stringify(stripAnsi(colored))}`);
  console.log(`link     → ${JSON.stringify(stripAnsi(link))}`);
  console.log(`width    → ${visibleWidth(colored)}`);
  console.log(`hasAnsi  → ${hasAnsi(colored)} / ${hasAnsi(plain)}`);
  console.log(`pad      → ${JSON.stringify(padEndVisible(colored, 20))}`);
}

module.exports = { stripAnsi, hasAnsi, visibleWidth, padEndVisible };
