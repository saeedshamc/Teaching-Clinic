'use strict';

const { execSync } = require('node:child_process');

const MINIMUMS = { node: '18.0.0', python: '3.8.0', git: '2.30.0' };

function parseVersion(text) {
  return (String(text).match(/\d+/g) || []).slice(0, 3).map(Number);
}

function versionAtLeast(current, minimum) {
  const a = parseVersion(current);
  const b = parseVersion(minimum);
  for (let i = 0; i < Math.max(a.length, b.length); i += 1) {
    const x = a[i] || 0;
    const y = b[i] || 0;
    if (x !== y) return x > y;
  }
  return true;
}

/** اجرای یک دستور و برگرداندن خروجی trimmed، یا null در صورت خطا. */
function readCommand(command) {
  try {
    return execSync(command, {
      encoding: 'utf8',
      stdio: ['ignore', 'pipe', 'ignore'],
      timeout: 5000,
    }).trim();
  } catch {
    return null;
  }
}

function buildReport(versions) {
  const lines = ['=== بررسی محیط ==='];
  let failed = 0;
  for (const tool of Object.keys(MINIMUMS)) {
    const raw = versions[tool];
    if (!raw) {
      lines.push(`${tool}: نصب نشده یا در PATH نیست ✗`);
      failed += 1;
      continue;
    }
    const ok = versionAtLeast(raw, MINIMUMS[tool]);
    if (!ok) failed += 1;
    lines.push(`${tool}: ${raw} ${ok ? '✓' : `✗ (حداقل ${MINIMUMS[tool]})`}`);
  }
  lines.push(failed === 0 ? 'همه‌چیز آماده است.' : `${failed} مورد نیاز به رسیدگی دارد.`);
  return { text: lines.join('\n'), failed };
}

function collectVersions() {
  return {
    node: process.version,
    python: readCommand('py -3 --version') || readCommand('python --version'),
    git: readCommand('git --version'),
  };
}

module.exports = { parseVersion, versionAtLeast, buildReport, collectVersions, MINIMUMS };

if (require.main === module) {
  const report = buildReport(collectVersions());
  console.log(report.text);
  process.exitCode = report.failed === 0 ? 0 : 1;
}
