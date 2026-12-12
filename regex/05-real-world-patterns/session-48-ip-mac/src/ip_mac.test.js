'use strict';

const test = require('node:test');
const assert = require('node:assert');

const {
  isIPv4,
  isIPv4CIDR,
  isIPv6,
  isMAC,
  normalizeMAC,
  ipToInt,
  extractIPs,
  extractMACs,
} = require('./ip_mac');

test('IPv4 معتبر', () => {
  for (const value of ['0.0.0.0', '192.168.1.1', '255.255.255.255', '10.0.0.255']) {
    assert.strictEqual(isIPv4(value), true, value);
  }
});

test('IPv4 نامعتبر', () => {
  for (const value of ['256.1.1.1', '1.2.3', '1.2.3.4.5', '01.2.3.4', 'a.b.c.d', '1.2.3.4\n']) {
    assert.strictEqual(isIPv4(value), false, value);
  }
});

test('CIDR', () => {
  assert.strictEqual(isIPv4CIDR('10.0.0.0/8'), true);
  assert.strictEqual(isIPv4CIDR('192.168.1.1/32'), true);
  assert.strictEqual(isIPv4CIDR('192.168.1.1/33'), false);
  assert.strictEqual(isIPv4CIDR('192.168.1.1'), false);
});

test('IPv6', () => {
  for (const value of ['::1', '2001:db8::1', 'fe80::1', '2001:0db8:0000:0000:0000:0000:0000:0001']) {
    assert.strictEqual(isIPv6(value), true, value);
  }
  for (const value of [':::', '2001:db8:::1', '2001:db8::1::2', '2001:0db8:0000:0000:0000:0000:0000:0001:2', 'abcd', '2001:db8:zzzz::1']) {
    assert.strictEqual(isIPv6(value), false, value);
  }
});

test('MAC', () => {
  for (const value of ['00:1a:2b:3c:4d:5e', '00-1A-2B-3C-4D-5E', '001a.2b3c.4d5e']) {
    assert.strictEqual(isMAC(value), true, value);
  }
  for (const value of ['00:1a:2b:3c:4d', '00:1a:2b:3c:4d:5e:6f', '0:1a:2b:3c:4d:5e', 'zz:1a:2b:3c:4d:5e']) {
    assert.strictEqual(isMAC(value), false, value);
  }
});

test('normalizeMAC', () => {
  assert.strictEqual(normalizeMAC('00-1A-2B-3C-4D-5E'), '00:1a:2b:3c:4d:5e');
  assert.strictEqual(normalizeMAC('001a.2b3c.4d5e'), '00:1a:2b:3c:4d:5e');
  assert.strictEqual(normalizeMAC('nope'), null);
});

test('ipToInt', () => {
  assert.strictEqual(ipToInt('0.0.0.1'), 1);
  assert.strictEqual(ipToInt('192.168.1.1'), 3232235777);
  assert.strictEqual(ipToInt('999.1.1.1'), null);
});

test('استخراج', () => {
  assert.deepStrictEqual(extractIPs('از 10.0.0.1 به 10.0.0.2 و 999.1.1.1'), ['10.0.0.1', '10.0.0.2', '999.1.1.1']);
  assert.deepStrictEqual(extractMACs('کارت 00:1A:2B:3C:4D:5E و 00-1a-2b-3c-4d-5f'), ['00:1A:2B:3C:4D:5E', '00-1a-2b-3c-4d-5f']);
});
