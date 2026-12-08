'use strict';

/**
 * اعتبارسنج فرم ثبت‌نام با الگوهای ترکیبی جلسهٔ ۱۰.
 * هر قاعده یک الگوی لنگر‌دار + پیام خطای فارسی دارد.
 */
const RULES = {
  username: {
    pattern: /^[a-zA-Z_][a-zA-Z0-9_]{2,15}$/,
    message: 'نام کاربری باید ۳ تا ۱۶ کاراکتر و با حرف یا _ شروع شود',
  },
  mobile: {
    pattern: /^09\d{9}$/,
    message: 'شمارهٔ موبایل باید با 09 شروع شود و ۱۱ رقم باشد',
  },
  postcode: {
    pattern: /^\d{5}-?\d{5}$/,
    message: 'کد پستی باید ۱۰ رقم باشد (خط تیره اختیاری)',
  },
  plate: {
    pattern: /^\d{2}[A-Z]\d{3}-\d{2}$/,
    message: 'پلاک باید به شکل 12A345-67 باشد',
  },
  invoice: {
    pattern: /^INV-\d{4}-\d{2}$/,
    message: 'شمارهٔ فاکتور باید به شکل INV-YYYY-NN باشد',
  },
};

/**
 * ورودی را فقط trim می‌کند؛ هیچ «اصلاح خودکار» دیگری انجام نمی‌دهد
 * تا کاربر بفهمد چه چیزی را اشتباه وارد کرده است.
 */
function normalize(value) {
  return typeof value === 'string' ? value.trim() : String(value ?? '');
}

/**
 * @param {Record<string, string>} fields
 * @param {string[]} [order] فیلدها به ترتیبی که در فرم نمایش داده می‌شوند
 * @returns {{ok: boolean, errors: Record<string, string>, checked: number}}
 */
function validateForm(fields, order = Object.keys(RULES)) {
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

module.exports = { RULES, normalize, validateForm };
