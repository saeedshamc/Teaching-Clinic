'use strict';

/** همان الگوهای جستجو، در JS. */

const CASES = [
  { name: 'واژهٔ cat', pattern: '\\bcat\\b', flags: '', positives: ['a cat'], negatives: ['concat'] },
  { name: 'TODO', pattern: 'TODO', flags: '', positives: ['TODO: fix'], negatives: ['todo'] },
  { name: 'عدد', pattern: '[0-9]+', flags: 'g', positives: ['a1b22'], negatives: ['abc'] },
  { name: 'هگز', pattern: '#[0-9a-f]{6}', flags: '', positives: ['#a1b2c3'], negatives: ['#a1b2c'] },
  { name: 'نقطهٔ متنی', pattern: 'a\\.b', flags: '', positives: ['a.b'], negatives: ['axb'] },
  { name: 'چندخطی', pattern: 'a\\nb', flags: '', positives: ['a\nb'], negatives: ['ab'] },
];

function text(value) {
  return String(value ?? '');
}

function countMatches(lines, pattern) {
  let count = 0;
  for (const line of lines) {
    count += (line.match(new RegExp(pattern, 'g')) || []).length;
  }
  return count;
}

function filesWith(files, pattern) {
  return Object.entries(files)
    .filter(([, content]) => new RegExp(pattern).test(content))
    .map(([name]) => name)
    .sort();
}

function firstMatchLine(lines, pattern) {
  for (let i = 0; i < lines.length; i += 1) {
    if (new RegExp(pattern).test(lines[i])) return i + 1;
  }
  return null;
}

module.exports = { CASES, countMatches, filesWith, firstMatchLine };
