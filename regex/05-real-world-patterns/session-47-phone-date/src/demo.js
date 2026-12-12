'use strict';

const {
  normalizePhone,
  isValidPhone,
  isValidIranMobile,
  iranMobileToE164,
  isValidDate,
  isRealDate,
  toISO,
  extractDates,
} = require('./phone_date');

const phones = ['+1 (415) 555-2671', '00 98 912 345 6789', '123', '+0123456789'];
console.log('=== جلسهٔ ۴۷: تلفن و تاریخ ===');
for (const value of phones) {
  console.log(`${value.padEnd(24)} normalized=${normalizePhone(value).padEnd(16)} valid=${isValidPhone(value)}`);
}
console.log('');
console.log(`موبایل ایران '0912 345 6789' → ${isValidIranMobile('0912 345 6789')} , E.164 ${iranMobileToE164('0912 345 6789')}`);
console.log(`موبایل ایران '0912345678' → ${isValidIranMobile('0912345678')}`);
console.log('');
const dates = ['2024-01-31', '2024-02-31', '2024-02-29', '2024-13-01'];
for (const value of dates) {
  console.log(`${value}  shape=${String(isValidDate(value)).padEnd(5)} real=${String(isRealDate(value)).padEnd(5)} iso=${toISO(value)}`);
}
console.log('');
console.log(`toISO('31/01/2024') → ${toISO('31/01/2024')}`);
console.log(`extractDates → ${JSON.stringify(extractDates('شروع 2024-01-31 و پایان 2024-02-29 است'))}`);
console.log('');
console.log('=== مقایسه با Date ===');
for (const value of ['2024-02-31', '2024-02-29']) {
  const d = new Date(`${value}T00:00:00Z`);
  console.log(`new Date('${value}') → ${Number.isNaN(d.getTime()) ? 'Invalid Date' : d.toISOString().slice(0, 10)}`);
}
console.log('');
console.log('=== مقایسهٔ $ و ارقام فارسی ===');
console.log(`$ با خط جدید پایانی → ${/^\d{4}-\d{2}-\d{2}$/.test('2024-01-31\n')}`);
console.log(`JS \\d با ارقام فارسی → ${/^\d{4}$/.test('۲۰۲۴')}`);
