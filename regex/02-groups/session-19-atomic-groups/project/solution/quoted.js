'use strict';

/**
 * اعتبارسنج مقدار داخل نقل‌قول با معادل گروه اتمیک.
 * `(?=([^"]*))\1` همان `(?>[^"]*)` است.
 */
const QUOTED = /^"(?=([^"]*))\1"$/;
const GREEDY = /^".*"$/;

function isQuoted(text) {
  return QUOTED.test(String(text ?? '').trim());
}

function unquote(text) {
  const value = String(text ?? '').trim();
  const m = QUOTED.exec(value);
  return m ? m[1] : null;
}

function analyze(text) {
  const value = String(text ?? '').trim();
  const inner = unquote(value);
  if (inner === null) return { ok: false, inner: null, length: 0 };
  return { ok: true, inner, length: inner.length };
}

module.exports = { QUOTED, GREEDY, isQuoted, unquote, analyze };

if (require.main === module) {
  console.log('=== اعتبارسنجی نقل‌قول ===');
  for (const text of ['"abc"', '""', '"a"b"', 'abc']) {
    console.log(`${JSON.stringify(text)} → ${isQuoted(text)}`);
  }

  console.log('=== استخراج محتوا ===');
  for (const text of ['"abc"', '""']) {
    console.log(`${JSON.stringify(text)} → ${JSON.stringify(unquote(text))}`);
  }

  console.log('=== اتمیک در برابر حریص ===');
  const broken = '"a"b"';
  console.log(
    `${JSON.stringify(broken)} → اتمیک: ${JSON.stringify(unquote(broken))} | حریص: ${JSON.stringify(GREEDY.exec(broken)?.[0] ?? null)}`,
  );

  console.log('=== گزارش ===');
  console.log(JSON.stringify(analyze('"report"')));

  console.log('=== گروه اتمیک در JS نیست ===');
  try {
    new RegExp('(?>a)');
  } catch (error) {
    console.log(`(?>a) → ${error.message}`);
  }
}
