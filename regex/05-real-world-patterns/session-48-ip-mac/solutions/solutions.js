'use strict';

const base = require('../src/ip_mac');

const { isIPv4, isIPv6, isMAC, normalizeMAC, ipToInt, extractIPs } = base;

function kindOf(value) {
  if (isIPv4(value)) return 'ipv4';
  if (isIPv6(value)) return 'ipv6';
  if (isMAC(value)) return 'mac';
  return 'unknown';
}

function isPrivate(value) {
  const n = ipToInt(value);
  if (n === null) return false;
  return (
    n >>> 24 === 10 ||
    (n >>> 20 === ((172 << 4) | 1)) ||
    (n >>> 16 === ((192 << 8) | 168)) ||
    n >>> 24 === 127
  );
}

function cleanAddresses(values) {
  const out = [];
  for (const value of values) {
    const raw = isMAC(value) ? normalizeMAC(value) : String(value).trim();
    if (kindOf(raw) !== 'unknown' && !out.includes(raw)) out.push(raw);
  }
  return out;
}

function ownSubnet(ip, cidr) {
  const network = ipToInt(cidr.split('/')[0]);
  const maskLength = Number(cidr.split('/')[1]);
  if (network === null || Number.isNaN(maskLength)) return false;
  const mask = maskLength === 0 ? 0 : (0xffffffff << (32 - maskLength)) >>> 0;
  const own = ipToInt(ip);
  return own !== null && (own & mask) === (network & mask);
}

module.exports = { ...base, kindOf, isPrivate, cleanAddresses, ownSubnet, extractIPs };
