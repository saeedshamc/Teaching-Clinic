'use strict';

const test = require('node:test');
const assert = require('node:assert');

const { cleanAddresses, isPrivate, kindOf, normalizeMAC, ownSubnet, extractIPs } = require('../../solutions/solutions');

test('فهرست تمیز', () => {
  assert.deepStrictEqual(cleanAddresses(['10.0.0.1', '10.0.0.1', 'AA-BB-CC-DD-EE-FF', 'x']), [
    '10.0.0.1',
    'aa:bb:cc:dd:ee:ff',
  ]);
});

test('نوع نشانی', () => {
  assert.strictEqual(kindOf('2001:db8::1'), 'ipv6');
});

test('شبکهٔ خصوصی', () => {
  assert.strictEqual(isPrivate('172.31.255.255'), true);
  assert.strictEqual(isPrivate('172.32.0.1'), false);
});

test('زیرشبکه', () => {
  assert.strictEqual(ownSubnet('10.0.5.4', '10.0.0.0/16'), true);
  assert.strictEqual(ownSubnet('10.1.5.4', '10.0.0.0/16'), false);
});

test('MAC نرمال', () => {
  assert.strictEqual(normalizeMAC('AABB.CCDD.EEFF'), 'aa:bb:cc:dd:ee:ff');
});

test('استخراج از متن', () => {
  assert.deepStrictEqual(extractIPs('پورت 1 از 192.168.0.1 به 192.168.0.2'), ['192.168.0.1', '192.168.0.2']);
});
