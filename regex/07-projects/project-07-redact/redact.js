'use strict';

/** پروژهٔ ۰۷: پنهان‌سازی ایمیل، موبایل و کارت بانکی با boundary. */

const RULES = [
  { name: 'email', label: '[EMAIL]', regex: /[A-Za-z0-9._%+-]+@[A-Za-z0-9-]+(?:\.[A-Za-z0-9-]+)+/g },
  { name: 'phone', label: '[PHONE]', regex: /(?<!\d)(?:\+98|0)9[0-9]{9}(?!\d)/g },
  { name: 'card', label: '[CARD]', regex: /(?<!\d)(?:[0-9]{4}[ -]?){3}[0-9]{4}(?!\d)/g },
];

function redact(text, options = {}) {
  const { placeholder = null, rules = RULES } = options;
  let out = String(text);
  for (const rule of rules) {
    const label = placeholder || rule.label;
    const re = new RegExp(rule.regex.source, rule.regex.flags);
    out = out.replace(re, label);
  }
  return out;
}

function audit(text) {
  const source = String(text);
  const counts = {};
  const clean = {};
  for (const rule of RULES) {
    const re = new RegExp(rule.regex.source, rule.regex.flags);
    const hits = source.match(re) || [];
    counts[rule.name] = hits.length;
    clean[rule.name] = hits;
  }
  return { counts, found: clean };
}

if (require.main === module) {
  const sample = [
    'user ali.reza@gmail.com phone 09121234567',
    'backup: +989121234567 and 0912-123-4567',
    'card 6037-9911-2345-6789 paid',
    'order 12345678901234567890 not a card',
    'code 99121234567 not a phone',
  ].join('\n');

  console.log('--- redacted ---');
  console.log(redact(sample));
  console.log('--- audit ---');
  console.log(JSON.stringify(audit(sample).counts));
  console.log('--- custom ---');
  console.log(redact('mail a@b.co', { placeholder: '***' }));
}

module.exports = { redact, audit, RULES };
