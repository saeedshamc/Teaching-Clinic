'use strict';

/** پروژهٔ ۱۸: لاگ امن: پنهان‌سازی مقدار کلیدهای حساس و توکن Bearer. */

const KEYS = 'password|passwd|pwd|secret|token|api_key|apikey|authorization|cookie|session';

const QUOTED_RE = new RegExp(
  `(["']?)(${KEYS})(\\1\\s*[:=]\\s*)(["'])([^"']*)(["'])`,
  'gi'
);
const UNQUOTED_RE = new RegExp(
  `\\b(${KEYS})(\\s*[:=]\\s*)((?:(?:Bearer|Basic)\\s+)?[^\\s,;&"']+)`,
  'gi'
);
const BEARER_RE = /\b(Bearer|Basic)\s+[A-Za-z0-9._~+/=-]+/gi;

function maskLog(text) {
  let out = String(text).replace(
    QUOTED_RE,
    (whole, q1, key, sep, openQuote, value, closeQuote) => `${q1}${key}${sep}${openQuote}***${closeQuote}`
  );
  out = out.replace(UNQUOTED_RE, (whole, key, sep) => `${key}${sep}***`);
  out = out.replace(BEARER_RE, (whole, scheme) => `${scheme} ***`);
  return out;
}

function countMasked(text) {
  let count = 0;
  maskLog(String(text)).replace(/\*\*\*/g, () => { count += 1; return ''; });
  return count;
}

if (require.main === module) {
  const lines = [
    '2024-05-01 level=info user=ali password=s3cr3t ok',
    '2024-05-01 level=debug token: abc.def.ghi user=bob',
    '{"user":"ali","password":"p@ss","api_key":"K-123"}',
    'Authorization: Bearer eyJhbGciOi.payload.sig',
    "session='xyz789'; user=carol",
    'call Bearer abc123 without key',
    'no secrets in this line',
  ];
  for (const line of lines) {
    console.log(`${line}  →  ${maskLog(line)}`);
  }
  console.log(`masked total → ${lines.reduce((sum, line) => sum + countMasked(line), 0)}`);
}

module.exports = { maskLog, countMasked };
