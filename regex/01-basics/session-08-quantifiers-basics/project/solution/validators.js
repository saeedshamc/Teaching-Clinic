'use strict';

const RULES = {
  year: /^\d{4}$/,
  pin: /^\d{4}$/,
  hexColor: /^#[0-9a-fA-F]{6}$/,
  isoDate: /^\d{4}-\d{2}-\d{2}$/,
  phoneDigits: /^\d{7,15}$/,
};

const isYear = (text) => RULES.year.test(text);
const isPin = (text) => RULES.pin.test(text);
const isHexColor = (text) => RULES.hexColor.test(text);
const isIsoDate = (text) => RULES.isoDate.test(text);
const isPhoneDigits = (text) => RULES.phoneDigits.test(text);

function digitRuns(text) {
  return [...text.matchAll(/\d+/g)].map((m) => m[0]);
}

function formatReport(values) {
  const lines = ['=== اعتبارسنجی ==='];
  lines.push(`isYear("${values.year}") = ${isYear(values.year)}`);
  lines.push(`isPin("${values.pin}") = ${isPin(values.pin)}`);
  lines.push(`isHexColor("${values.hexColor}") = ${isHexColor(values.hexColor)}`);
  lines.push(`isIsoDate("${values.isoDate}") = ${isIsoDate(values.isoDate)}`);
  lines.push(`isPhoneDigits("${values.phoneDigits}") = ${isPhoneDigits(values.phoneDigits)}`);
  lines.push(`digitRuns("${values.text}") = [${digitRuns(values.text).join('، ')}]`);
  return lines.join('\n');
}

module.exports = {
  RULES,
  isYear,
  isPin,
  isHexColor,
  isIsoDate,
  isPhoneDigits,
  digitRuns,
  formatReport,
};

if (require.main === module) {
  console.log(
    formatReport({
      year: '1403',
      pin: '0912',
      hexColor: '#a1b2c3',
      isoDate: '2026-12-07',
      phoneDigits: '09121234567',
      text: 'a1 bb22 c333',
    }),
  );
}
