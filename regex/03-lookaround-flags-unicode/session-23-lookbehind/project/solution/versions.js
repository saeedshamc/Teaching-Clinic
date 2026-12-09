'use strict';

/** استخراج نسخه‌ها با lookbehind. */

const SEMVER = /\d+\.\d+\.\d+/g;
const AT_SEMVER = /(?<=@)\d+\.\d+\.\d+/g;
const V_SEMVER = /(?<=v)\d+\.\d+\.\d+/g;

function safeText(text) {
  return String(text ?? '');
}

function extractVersions(text) {
  return safeText(text).match(SEMVER) ?? [];
}

function scopedVersion(text) {
  const found = safeText(text).match(AT_SEMVER);
  if (!found || found.length === 0) return null;
  return found[found.length - 1];
}

function byPrefix(text, prefix) {
  const pattern = prefix === 'v' ? V_SEMVER : AT_SEMVER;
  const found = safeText(text).match(pattern);
  return found ?? [];
}

function compareVersions(a, b) {
  const left = a.split('.').map(Number);
  const right = b.split('.').map(Number);
  for (let i = 0; i < 3; i += 1) {
    if (left[i] !== right[i]) return left[i] - right[i];
  }
  return 0;
}

function latestVersion(versions) {
  const list = (versions ?? []).filter((v) => /^\d+\.\d+\.\d+$/.test(v));
  if (list.length === 0) return null;
  return list.slice().sort(compareVersions).pop();
}

function bumpPatch(version) {
  const value = safeText(version);
  if (!/^\d+\.\d+\.\d+$/.test(value)) return null;
  const [major, minor, patch] = value.split('.').map(Number);
  return `${major}.${minor}.${patch + 1}`;
}

module.exports = { extractVersions, scopedVersion, byPrefix, compareVersions, latestVersion, bumpPatch };
