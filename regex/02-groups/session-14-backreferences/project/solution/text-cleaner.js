'use strict';

/**
 * پاک‌ساز کلمات تکراری با backreference.
 * `\1` همان متنِ گروه ۱ را می‌خواهد، نه همان شکل را.
 */
const REPEATED = /\b(\w+)\s+\1\b/gi;

function findRepeated(text) {
  const found = [];
  for (const m of String(text ?? '').matchAll(REPEATED)) {
    found.push(m[1]);
  }
  return found;
}

/** یک پاس اصلاح؛ سه تکرار پشت‌هم را کامل حل نمی‌کند. */
function collapseOnce(text) {
  return String(text ?? '').replace(REPEATED, '$1');
}

/** اصلاح تا پایدار شدن، با سقف پاس‌ها تا حلقهٔ بی‌نهایت نشود. */
function collapseAll(text, limit = 10) {
  let current = String(text ?? '');
  let passes = 0;

  while (passes < limit) {
    const next = collapseOnce(current);
    if (next === current) break;
    current = next;
    passes += 1;
  }

  return { text: current, passes, changed: passes > 0 };
}

function countWords(text) {
  return String(text ?? '')
    .trim()
    .split(/\s+/)
    .filter(Boolean).length;
}

function report(text) {
  const words = findRepeated(text);
  const collapsed = collapseAll(text);
  return {
    removed: countWords(text) - countWords(collapsed.text),
    words,
    text: collapsed.text,
    passes: collapsed.passes,
  };
}

module.exports = { REPEATED, findRepeated, collapseOnce, collapseAll, countWords, report };

if (require.main === module) {
  console.log('=== پیدا کردن تکرارها ===');
  const sample = 'the the cat sat sat down';
  console.log(`${JSON.stringify(sample)} → ${JSON.stringify(findRepeated(sample))}`);

  console.log('=== یک بار اصلاح ===');
  for (const text of [sample, 'a a a b']) {
    console.log(`${JSON.stringify(text)} → ${JSON.stringify(collapseOnce(text))}`);
  }

  console.log('=== تا پایدار شدن ===');
  const fixed = collapseAll('a a a b');
  console.log(`${JSON.stringify('a a a b')} → ${JSON.stringify(fixed.text)} (${fixed.passes} پاس)`);

  console.log('=== گزارش ===');
  console.log(JSON.stringify(report(sample)));
}
