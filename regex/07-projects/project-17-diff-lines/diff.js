'use strict';

/** پروژهٔ ۱۷: مقایسهٔ خط‌به‌خط با LCS و خروجی unified. */

function splitLines(text) {
  const raw = String(text).replace(/\r\n?/g, '\n').split('\n');
  if (raw.length > 0 && raw[raw.length - 1] === '') raw.pop();
  return raw;
}

function diffOps(aText, bText) {
  const a = splitLines(aText);
  const b = splitLines(bText);
  const rows = a.length;
  const cols = b.length;
  const table = Array.from({ length: rows + 1 }, () => new Array(cols + 1).fill(0));

  for (let i = rows - 1; i >= 0; i -= 1) {
    for (let j = cols - 1; j >= 0; j -= 1) {
      table[i][j] = a[i] === b[j] ? table[i + 1][j + 1] + 1 : Math.max(table[i + 1][j], table[i][j + 1]);
    }
  }

  const ops = [];
  let i = 0;
  let j = 0;
  while (i < rows && j < cols) {
    if (a[i] === b[j]) {
      ops.push({ type: 'equal', line: a[i], aLine: i + 1, bLine: j + 1 });
      i += 1;
      j += 1;
    } else if (table[i + 1][j] >= table[i][j + 1]) {
      ops.push({ type: 'del', line: a[i], aLine: i + 1, bLine: null });
      i += 1;
    } else {
      ops.push({ type: 'add', line: b[j], aLine: null, bLine: j + 1 });
      j += 1;
    }
  }
  while (i < rows) {
    ops.push({ type: 'del', line: a[i], aLine: i + 1, bLine: null });
    i += 1;
  }
  while (j < cols) {
    ops.push({ type: 'add', line: b[j], aLine: null, bLine: j + 1 });
    j += 1;
  }
  return ops;
}

function range(start, count) {
  if (count === 0) return `${start},0`;
  return count === 1 ? `${start}` : `${start},${count}`;
}

function unified(aText, bText, { context = 1, fromName = 'a', toName = 'b' } = {}) {
  const ops = diffOps(aText, bText);
  const changed = [];
  ops.forEach((op, index) => {
    if (op.type !== 'equal') changed.push(index);
  });

  let oldBefore = 0;
  let newBefore = 0;
  const prefixOld = [];
  const prefixNew = [];
  ops.forEach((op, index) => {
    prefixOld[index] = oldBefore;
    prefixNew[index] = newBefore;
    if (op.type === 'equal' || op.type === 'del') oldBefore += 1;
    if (op.type === 'equal' || op.type === 'add') newBefore += 1;
  });

  const regions = [];
  for (const index of changed) {
    const start = Math.max(0, index - context);
    const end = Math.min(ops.length - 1, index + context);
    const last = regions[regions.length - 1];
    if (last && start <= last.end + 1) last.end = Math.max(last.end, end);
    else regions.push({ start, end });
  }

  if (regions.length === 0) return '';

  const out = [`--- ${fromName}`, `+++ ${toName}`];
  for (const region of regions) {
    const slice = ops.slice(region.start, region.end + 1);
    const oldCount = slice.filter((op) => op.type !== 'add').length;
    const newCount = slice.filter((op) => op.type !== 'del').length;
    const oldStart = prefixOld[region.start] + 1;
    const newStart = prefixNew[region.start] + 1;
    out.push(`@@ -${range(oldStart, oldCount)} +${range(newStart, newCount)} @@`);
    for (const op of slice) {
      const mark = op.type === 'equal' ? ' ' : op.type === 'del' ? '-' : '+';
      out.push(`${mark}${op.line}`);
    }
  }
  return out.join('\n');
}

if (require.main === module) {
  const before = ['alpha', 'beta', 'gamma', 'delta', 'epsilon', 'zeta'].join('\n');
  const after = ['alpha', 'BETA', 'gamma', 'delta', 'epsilon', 'zeta', 'eta'].join('\n');

  console.log('--- ops ---');
  for (const op of diffOps(before, after)) {
    console.log(`${op.type.padEnd(5)} ${op.line}`);
  }
  console.log('--- unified ---');
  console.log(unified(before, after, { fromName: 'old.txt', toName: 'new.txt' }));
  console.log('--- same ---');
  console.log(JSON.stringify(unified(before, before)));
}

module.exports = { splitLines, diffOps, unified };
