'use strict';

/**
 * الگوهای جلسهٔ ۱۰: ترکیب مبانی جلسات ۳ تا ۹ برای نیازهای واقعی.
 * هر الگو با لنگر شروع/پایان بسته شده تا فقط «کل رشتهٔ معتبر» قبول شود.
 */
const CASES = [
  {
    name: 'کد پستی ایران (۱۰ رقم، خط تیرهٔ اختیاری)',
    pattern: String.raw`^\d{5}-?\d{5}$`,
    positives: ['1234567890', '12345-67890'],
    negatives: ['123456789', '12345678901', '12345 67890', '12345-6789'],
    note: 'دو گروه پنج‌رقمی، خط تیره اختیاری.',
  },
  {
    name: 'شمارهٔ موبایل ایران',
    pattern: String.raw`^09\d{9}$`,
    positives: ['09121234567', '09901234567'],
    negatives: ['0912123456', '9121234567', '091212345678', '0912-1234567'],
    note: 'پیشوند 09 و دقیقاً ۹ رقم بعد از آن.',
  },
  {
    name: 'نام کاربری',
    pattern: String.raw`^[a-zA-Z_][a-zA-Z0-9_]{2,15}$`,
    positives: ['user_1', 'abc', 'a_very_long_name'],
    negatives: ['1abc', 'ab', 'user-name', 'user name', 'a'.repeat(17)],
    note: 'شروع با حرف یا _، سپس ۲ تا ۱۵ کاراکتر مجاز؛ کل طول ۳ تا ۱۶.',
  },
  {
    name: 'IPv4 ساده',
    pattern: String.raw`^\d{1,3}\.\d{1,3}\.\d{1,3}\.\d{1,3}$`,
    positives: ['192.168.1.1', '0.0.0.0', '255.255.255.255'],
    negatives: ['1.2.3', '1.2.3.4.5', '1.2.3.', 'a.b.c.d', '1..2.3'],
    note: 'فقط شکل آدرس را بررسی می‌کند؛ 999.999.999.999 هم قبول می‌شود (بازه در جلسهٔ ۴۱).',
  },
  {
    name: 'نسخهٔ نرم‌افزار',
    pattern: String.raw`^v?\d+\.\d+\.\d+$`,
    positives: ['v1.2.3', '1.2.3', 'v10.0.42'],
    negatives: ['v1.2', '1.2.3.4', 'version1.2.3', 'v1.2.x'],
    note: 'v اختیاری، سه عدد جداشده با نقطه.',
  },
  {
    name: 'پلاک خودرو (حرف لاتین)',
    pattern: String.raw`^\d{2}[A-Z]\d{3}-\d{2}$`,
    positives: ['12A345-67', '00B000-00'],
    negatives: ['1A345-67', '12a345-67', '12A3456-67', '12A34567'],
    note: 'دو رقم، یک حرف لاتین بزرگ، سه رقم، خط تیره، دو رقم.',
  },
  {
    name: 'سه فیلد جداشده با کاما',
    pattern: String.raw`^[^,]+,[^,]+,[^,]+$`,
    positives: ['a,b,c', '1,2,3', 'x y,z w,v'],
    negatives: ['a,b', 'a,,c', 'a,b,c,d'],
    note: 'هر فیلد یک یا چند کاراکتر غیرکاما.',
  },
  {
    name: 'شمارهٔ فاکتور',
    pattern: String.raw`^INV-\d{4}-\d{2}$`,
    positives: ['INV-2024-07', 'INV-0001-12'],
    negatives: ['INV-24-07', 'inv-2024-07', 'INV-2024-7', 'INV2024-07'],
    note: 'پیشوند ثابت + سال چهاررقمی + شمارهٔ دورقمی.',
  },
];

function matches(testCase, text) {
  return new RegExp(testCase.pattern, testCase.flags || '').test(text);
}

module.exports = { CASES, matches };
