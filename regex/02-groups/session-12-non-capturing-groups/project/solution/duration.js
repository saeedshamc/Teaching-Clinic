'use strict';

/**
 * پارسر مدت زمان با گروه‌های non-capturing.
 * هر واحد یک پرانتز درونی (capturing) و یک پرانتز بیرونی (?:...) دارد.
 */
const DURATION = /^(?:(\d+)h)?(?:(\d+)m)?(?:(\d+)s)?$/;

const UNIT_SECONDS = { hours: 3600, minutes: 60, seconds: 1 };

/** @returns {{hours:number, minutes:number, seconds:number}|null} */
function parseDuration(text) {
  const raw = String(text ?? '').trim();
  // هر سه بخش اختیاری‌اند، پس '' هم match می‌شود؛ رد کردنش وظیفهٔ ماست.
  if (raw === '') return null;

  const m = DURATION.exec(raw);
  if (!m) return null;

  return {
    hours: Number(m[1] ?? 0),
    minutes: Number(m[2] ?? 0),
    seconds: Number(m[3] ?? 0),
  };
}

function toSeconds({ hours = 0, minutes = 0, seconds = 0 }) {
  return hours * UNIT_SECONDS.hours + minutes * UNIT_SECONDS.minutes + seconds;
}

function formatSeconds(total) {
  let rest = total;
  const hours = Math.floor(rest / 3600);
  rest -= hours * 3600;
  const minutes = Math.floor(rest / 60);
  const seconds = rest - minutes * 60;

  let out = '';
  if (hours) out += `${hours}h`;
  if (minutes) out += `${minutes}m`;
  if (seconds || out === '') out += `${seconds}s`;
  return out;
}

/** @returns {{totalSeconds:number, text:string, failed:number}} */
function sumDurations(items) {
  let totalSeconds = 0;
  let failed = 0;

  for (const item of items) {
    const parsed = parseDuration(item);
    if (parsed === null) {
      failed += 1;
      continue;
    }
    totalSeconds += toSeconds(parsed);
  }

  return { totalSeconds, text: formatSeconds(totalSeconds), failed };
}

module.exports = { DURATION, parseDuration, toSeconds, formatSeconds, sumDurations };

if (require.main === module) {
  console.log('=== تجزیهٔ مدت ===');
  for (const text of ['1h30m', '45s', '']) {
    const parsed = parseDuration(text);
    console.log(`${JSON.stringify(text)} → ${parsed === null ? 'null (رشتهٔ خالی با وجود match شدن رد می‌شود)' : JSON.stringify(parsed)}`);
  }

  console.log('=== قالب‌بندی ===');
  for (const seconds of [5400, 3661, 0]) {
    console.log(`${seconds} → ${JSON.stringify(formatSeconds(seconds))}`);
  }

  console.log('=== جمع ===');
  for (const items of [['1h30m', '45s', '1h'], ['1h', 'bad']]) {
    const report = sumDurations(items);
    if (report.failed === 0) {
      console.log(`${JSON.stringify(items)} → ${report.totalSeconds} ثانیه = ${JSON.stringify(report.text)} | نامعتبر: 0`);
    } else {
      console.log(`${JSON.stringify(items)} → نامعتبر: ${report.failed}`);
    }
  }
}
