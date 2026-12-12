'use strict';

const test = require('node:test');
const assert = require('node:assert');

const { kindOf, isPrivate, cleanAddresses, ownSubnet, normalizeMAC } = require('./solutions');

test('kindOf', () => {
  assert.strictEqual(kindOf('192.168.1.1'), 'ipv4');
  assert.strictEqual(kindOf('2001:db8::1'), 'ipv6');
  assert.strictEqual(kindOf('00:1A:2B:3C:4D:5E'), 'mac');
  assert.strictEqual(kindOf('nope'), 'unknown');
});

test('isPrivate', () => {
  assert.strictEqual(isPrivate('10.1.2.3'), true);
  assert.strictEqual(isPrivate('172.16.0.1'), true);
  assert.strictEqual(isPrivate('192.168.0.1'), true);
  assert.strictEqual(isPrivate('8.8.8.8'), false);
});

test('cleanAddresses', () => {
  assert.deepStrictEqual(cleanAddresses(['192.168.1.1', ' 192.168.1.1 ', 'nope', '001a.2b3c.4d5e']), [
    '192.168.1.1',
    '00:1a:2b:3c:4d:5e',
  ]);
});

test('ownSubnet', () => {
  assert.strictEqual(ownSubnet('192.168.1.10', '192.168.1.0/24'), true);
  assert.strictEqual(ownSubnet('192.168.2.10', '192.168.1.0/24'), false);
});

test('normalizeMAC', () => {
  assert.strictEqual(normalizeMAC('AA-BB-CC-DD-EE-FF'), 'aa:bb:cc:dd:ee:ff');
});

test('ownSubnet with /32', () => {
  assert.strictEqual(ownSubnet('10.0.0.1', '10.0.0.1/32'), true);
  assert.strictEqual(ownSubnet('10.0.0.2', '10.0.0.1/32'), false);
});
