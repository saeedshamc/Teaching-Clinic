'use strict';

/** جلسهٔ ۴۸: IP و MAC — محدودهٔ هر بخش، شکل‌های نوشتن و نرمال‌سازی. */

const OCTET = '(?:25[0-5]|2[0-4]\\d|1\\d{2}|[1-9]?\\d)';
const IPV4_RE = new RegExp(`^${OCTET}(?:\\.${OCTET}){3}$`);
const IPV4_CIDR_RE = new RegExp(`^${OCTET}(?:\\.${OCTET}){3}/(?:3[0-2]|[12]?\\d)$`);
const IPV6_GROUP = /^[0-9a-f]{1,4}$/i;
const MAC_COLON_RE = /^(?:[0-9a-f]{2}[:-]){5}[0-9a-f]{2}$/i;
const MAC_DOTTED_RE = /^(?:[0-9a-f]{4}\.){2}[0-9a-f]{4}$/i;
const IP_IN_TEXT = /\b(?:\d{1,3}\.){3}\d{1,3}\b/g;
const MAC_IN_TEXT = /\b(?:[0-9a-f]{2}[:-]){5}[0-9a-f]{2}\b/gi;

function text(value) {
  return String(value ?? '');
}

function isIPv4(value) {
  return IPV4_RE.test(text(value));
}

function isIPv4CIDR(value) {
  return IPV4_CIDR_RE.test(text(value));
}

function isIPv6(value) {
  const raw = text(value);
  if (!raw.includes(':')) return false;
  const halves = raw.split('::');
  if (halves.length > 2) return false;
  const left = halves[0] ? halves[0].split(':') : [];
  const right = halves.length === 2 && halves[1] ? halves[1].split(':') : [];
  const compressed = halves.length === 2;
  // با `::` حداقل یک گروه حذف می‌شود؛ بدون آن باید هر ۸ گروه نوشته شوند.
  if (compressed ? left.length + right.length > 7 : left.length !== 8) return false;
  return [...left, ...right].every((group) => IPV6_GROUP.test(group));
}

function isMAC(value) {
  const raw = text(value);
  return MAC_COLON_RE.test(raw) || MAC_DOTTED_RE.test(raw);
}

function normalizeMAC(value) {
  const raw = text(value).replace(/[.:-]/g, '');
  if (!/^[0-9a-f]{12}$/i.test(raw)) return null;
  return raw.toLowerCase().match(/.{2}/g).join(':');
}

function ipToInt(value) {
  if (!isIPv4(value)) return null;
  return text(value)
    .split('.')
    .reduce((acc, part) => acc * 256 + Number(part), 0);
}

function extractIPs(value) {
  return text(value).match(IP_IN_TEXT) || [];
}

function extractMACs(value) {
  return text(value).match(MAC_IN_TEXT) || [];
}

module.exports = {
  OCTET,
  IPV4_RE,
  IPV4_CIDR_RE,
  MAC_COLON_RE,
  MAC_DOTTED_RE,
  IP_IN_TEXT,
  MAC_IN_TEXT,
  isIPv4,
  isIPv4CIDR,
  isIPv6,
  isMAC,
  normalizeMAC,
  ipToInt,
  extractIPs,
  extractMACs,
};
