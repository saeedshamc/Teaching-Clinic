'use strict';

/** جلسهٔ ۶۰: کتابخانهٔ الگو — هر الگو با نمونه، نگهبان و تست. */

const LIBRARY = [
  {
    id: 'email',
    // برچسب دامنه جدا سنجیده می‌شود: `a@b..com` نباید بگذرد.
    pattern: /^[A-Za-z0-9._%+-]+@(?:[A-Za-z0-9](?:[A-Za-z0-9-]*[A-Za-z0-9])?\.)+[A-Za-z]{2,}$/,
    description: 'ایمیل با بخش محلی و دامنه و TLD دو حرفی یا بیشتر',
    good: ['a@b.co', 'first.last+tag@sub.example.com'],
    bad: ['a@b', 'a@b..com', '@b.co'],
  },
  {
    id: 'url',
    pattern: /^https?:\/\/[^\s/?#]+(?:[/?#]\S*)?$/i,
    description: 'نشانی http و https',
    good: ['https://a.com', 'http://a.io/x?y=1#z'],
    bad: ['ftp://a.com', 'a.com', 'https://'],
  },
  {
    id: 'ipv4',
    pattern: /^(?:25[0-5]|2[0-4]\d|1\d{2}|[1-9]?\d)(?:\.(?:25[0-5]|2[0-4]\d|1\d{2}|[1-9]?\d)){3}$/,
    description: 'IPv4 با محدودهٔ درست هر بخش',
    good: ['0.0.0.0', '192.168.1.1', '255.255.255.255'],
    bad: ['256.1.1.1', '1.2.3', '01.2.3.4'],
  },
  {
    id: 'iso-date',
    pattern: /^\d{4}-(?:0[1-9]|1[0-2])-(?:0[1-9]|[12]\d|3[01])$/,
    description: 'تاریخ ISO با ماه و روز در محدوده (تقویم جدا)',
    good: ['2024-01-31', '2024-12-01'],
    bad: ['2024-13-01', '2024-1-1', '2024-00-10'],
  },
  {
    id: 'iran-mobile',
    pattern: /^(?:\+98|0098|0)9\d{9}$/,
    description: 'موبایل ایران در سه شکل نوشتن',
    good: ['09123456789', '+989123456789', '00989123456789'],
    bad: ['0912345678', '02188776655'],
  },
  {
    id: 'hex-color',
    pattern: /^#(?:[0-9a-f]{3}|[0-9a-f]{6})$/i,
    description: 'رنگ هگز سه یا شش رقمی',
    good: ['#fff', '#A1B2C3'],
    bad: ['fff', '#ggg', '#12345'],
  },
  {
    id: 'slug',
    pattern: /^[a-z0-9]+(?:-[a-z0-9]+)*$/,
    description: 'نامک با حرف کوچک و رقم و خط تیره',
    good: ['regex-course', 'a1'],
    bad: ['Regex-Course', '-a', 'a--b'],
  },
  {
    id: 'uuid',
    pattern: /^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i,
    description: 'UUID نسخهٔ ۱ تا ۵',
    good: ['123e4567-e89b-12d3-a456-426614174000'],
    bad: ['123e4567-e89b-02d3-a456-426614174000', 'not-a-uuid'],
  },
];

function get(id) {
  return LIBRARY.find((entry) => entry.id === id) || null;
}

function validate(id, value) {
  const entry = get(id);
  if (!entry) return { ok: false, reason: 'unknown-pattern' };
  const raw = String(value ?? '');
  if (raw.length > 1024) return { ok: false, reason: 'too-long' };
  const ok = entry.pattern.test(raw);
  return { ok, reason: ok ? '' : 'format' };
}

function ids() {
  return LIBRARY.map((entry) => entry.id);
}

function selfTest() {
  return LIBRARY.map((entry) => {
    const failures = [];
    for (const value of entry.good) {
      if (!entry.pattern.test(value)) failures.push(`good:${value}`);
    }
    for (const value of entry.bad) {
      if (entry.pattern.test(value)) failures.push(`bad:${value}`);
    }
    if (!entry.good.length || !entry.bad.length) failures.push('missing-examples');
    return { id: entry.id, cases: entry.good.length + entry.bad.length, ok: failures.length === 0, failures };
  });
}

function describe(id) {
  const entry = get(id);
  if (!entry) return '';
  return `${entry.id}: ${entry.description} (${entry.pattern.source})`;
}

function validateAll(values) {
  const out = {};
  for (const [id, value] of Object.entries(values)) out[id] = validate(id, value);
  return out;
}

module.exports = { LIBRARY, get, validate, ids, selfTest, describe, validateAll };
