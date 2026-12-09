'use strict';

/**
 * پارسر و مقایسه‌گر نسخهٔ معنایی با گروه‌های نام‌دار.
 * مقایسهٔ prerelease ساده‌شده و متنی است، نه دقیقاً مطابق SemVer 2.0.
 */
const SEMVER = /^v(?<major>\d+)\.(?<minor>\d+)\.(?<patch>\d+)(?:-(?<prerelease>[0-9A-Za-z.-]+))?$/;

function parseVersion(text) {
  const m = SEMVER.exec(String(text ?? '').trim());
  if (!m) return null;

  return {
    major: Number(m.groups.major),
    minor: Number(m.groups.minor),
    patch: Number(m.groups.patch),
    prerelease: m.groups.prerelease ?? null,
  };
}

function compare(a, b) {
  const left = parseVersion(a);
  const right = parseVersion(b);
  if (!left || !right) throw new Error(`نسخهٔ نامعتبر: ${!left ? a : b}`);

  for (const field of ['major', 'minor', 'patch']) {
    if (left[field] !== right[field]) return left[field] < right[field] ? -1 : 1;
  }

  if (left.prerelease === right.prerelease) return 0;
  if (left.prerelease === null) return 1; // نسخهٔ نهایی بزرگ‌تر است
  if (right.prerelease === null) return -1;
  return left.prerelease < right.prerelease ? -1 : 1;
}

function sortVersions(list) {
  const valid = [];
  const invalid = [];

  for (const item of list) {
    if (parseVersion(item) === null) invalid.push(item);
    else valid.push(item);
  }

  valid.sort(compare);
  return { ok: invalid.length === 0, sorted: valid, invalid };
}

module.exports = { SEMVER, parseVersion, compare, sortVersions };

if (require.main === module) {
  console.log('=== تجزیهٔ نسخه ===');
  for (const text of ['v1.2.3', 'v1.2.3-beta.4', '1.2.3']) {
    const version = parseVersion(text);
    console.log(`${JSON.stringify(text)} → ${version === null ? 'null' : JSON.stringify(version)}`);
  }

  console.log('=== مقایسه ===');
  for (const [a, b] of [
    ['v1.2.3', 'v1.10.0'],
    ['v2.0.0', 'v2.0.0'],
    ['v1.2.3-beta.4', 'v1.2.3'],
  ]) {
    console.log(`${a} در برابر ${b} → ${compare(a, b)}`);
  }

  console.log('=== مرتب‌سازی ===');
  const input = ['v1.10.0', 'v1.2.3', 'v1.2.3-beta.4', 'bad'];
  const report = sortVersions(input);
  console.log(`${JSON.stringify(input)} → ${JSON.stringify(report.sorted)} | نامعتبر: ${report.invalid.length}`);
}
