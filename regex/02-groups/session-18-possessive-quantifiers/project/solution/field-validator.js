'use strict';

/**
 * اعتبارسنج فیلد با الگوهای سخت‌گیرانه.
 * JavaScript possessive ندارد؛ این‌جا کلاس نقیض و لنگر جای آن را می‌گیرند.
 */
const RULES = {
  title: {
    pattern: /^"[^"]*"$/,
    message: 'عنوان باید داخل "..." باشد',
  },
  code: {
    pattern: /^\d+$/,
    message: 'کد باید فقط رقم باشد',
  },
  email: {
    pattern: /^\w+@\w+\.\w+$/,
    message: 'ایمیل باید به شکل a@b.co باشد',
  },
};

function normalize(value) {
  return typeof value === 'string' ? value.trim() : String(value ?? '');
}

function validate(fields, order = Object.keys(RULES)) {
  const errors = {};
  let checked = 0;

  for (const name of order) {
    const rule = RULES[name];
    if (!rule) throw new Error(`قاعده‌ای برای فیلد «${name}» تعریف نشده است`);

    const value = normalize(fields[name] ?? '');
    if (value === '') {
      errors[name] = 'این فیلد خالی است';
      continue;
    }
    checked += 1;
    if (!rule.pattern.test(value)) errors[name] = rule.message;
  }

  return { ok: Object.keys(errors).length === 0, errors, checked };
}

function engineSupportsPossessive() {
  try {
    new RegExp('a*+');
    return true;
  } catch {
    return false;
  }
}

module.exports = { RULES, normalize, validate, engineSupportsPossessive };

if (require.main === module) {
  console.log('=== اعتبارسنجی ===');
  const report = validate({ title: 'abc', code: '12a', email: 'a@b.co' });
  console.log(JSON.stringify(report));

  console.log('=== possessive در JS نیست ===');
  console.log(`engineSupportsPossessive: ${engineSupportsPossessive()}`);
  try {
    new RegExp('a*+');
  } catch (error) {
    console.log(`a*+ → ${error.message}`);
  }

  console.log('=== معادل اتمیک ===');
  console.log(`^"(?=(.*))\\1"$ روی '"abc"' → ${/^"(?=(.*))\1"$/.test('"abc"')}`);
}
