'use strict';

const { isIPv4, isIPv4CIDR, isIPv6, isMAC, normalizeMAC, ipToInt, extractIPs } = require('./ip_mac');

console.log('=== جلسهٔ ۴۸: IP و MAC ===');
for (const value of ['192.168.1.1', '255.255.255.255', '256.1.1.1', '192.168.01.1', '1.2.3', '10.0.0.0/8', '10.0.0.0/33']) {
  console.log(`${value.padEnd(20)} ipv4=${String(isIPv4(value)).padEnd(5)} cidr=${isIPv4CIDR(value)}`);
}
console.log('');
for (const value of ['::1', '2001:db8::1', '2001:0db8:0000:0000:0000:0000:0000:0001', '2001:db8::1::2', '::ffff:192.168.1.1', 'fe80::1%eth0']) {
  console.log(`${value.padEnd(42)} ipv6=${isIPv6(value)}`);
}
console.log('');
for (const value of ['00:1A:2B:3C:4D:5E', '00-1a-2b-3c-4d-5e', '001a.2b3c.4d5e', '0:1a:2b:3c:4d:5e']) {
  console.log(`${value.padEnd(22)} mac=${String(isMAC(value)).padEnd(5)} normalized=${normalizeMAC(value)}`);
}
console.log('');
console.log(`ipToInt('192.168.1.1') → ${ipToInt('192.168.1.1')}`);
console.log(`extractIPs → ${JSON.stringify(extractIPs('از 10.0.0.1 به 10.0.0.2 و 999.1.1.1'))}`);
console.log('');
console.log('=== مقایسه با net.isIP ===');
const net = require('node:net');
for (const value of ['192.168.1.1', '192.168.01.1', '2001:db8::1', '::ffff:192.168.1.1']) {
  console.log(`${value.padEnd(22)} net.isIP=${net.isIP(value)} regex=${value.includes(':') ? (isIPv6(value) ? 6 : 0) : isIPv4(value) ? 4 : 0}`);
}
