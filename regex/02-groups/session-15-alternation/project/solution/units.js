'use strict';

/**
 * نرمال‌ساز واحد اندازه‌گیری با alternation.
 * `?<unit>` یکی از چهار واحد را می‌گیرد؛ `\s*` فاصلهٔ اختیاری است.
 */
const MEASUREMENT = /^(?<value>\d+(?:\.\d+)?)\s*(?<unit>km|mi|m|ft)$/;

const METERS = { km: 1000, m: 1, mi: 1609.344, ft: 0.3048 };

function parseMeasurement(text) {
  const m = MEASUREMENT.exec(String(text ?? '').trim());
  if (!m) return null;

  const value = Number(m.groups.value);
  const unit = m.groups.unit;
  return { value, unit, meters: value * METERS[unit] };
}

function formatMeters(meters) {
  const rounded = Math.round(meters * 10) / 10;
  return `${rounded} m`;
}

function sumMeasurements(items) {
  let total = 0;
  let failed = 0;

  for (const item of items) {
    const parsed = parseMeasurement(item);
    if (parsed === null) {
      failed += 1;
      continue;
    }
    total += parsed.meters;
  }

  return { totalMeters: Math.round(total * 10) / 10, text: formatMeters(total), failed };
}

module.exports = { MEASUREMENT, METERS, parseMeasurement, formatMeters, sumMeasurements };

if (require.main === module) {
  console.log('=== تبدیل به متر ===');
  for (const text of ['10km', '3.5mi', '500m']) {
    const parsed = parseMeasurement(text);
    console.log(`${JSON.stringify(text)} → ${formatMeters(parsed.meters)}`);
  }

  console.log('=== واحد نامعتبر ===');
  const bad = parseMeasurement('10ly');
  console.log(`${JSON.stringify('10ly')} → ${bad === null ? 'null' : JSON.stringify(bad)}`);

  console.log('=== جمع ===');
  for (const items of [['1km', '500m'], ['1km', 'bad']]) {
    const report = sumMeasurements(items);
    console.log(`${JSON.stringify(items)} → ${report.text} | نامعتبر: ${report.failed}`);
  }
}
