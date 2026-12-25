// tiny test runner
const assert = require('assert');
const s = require('./server');
// server listens on ephemeral port — just verify module loads
assert.ok(s, 'server module loaded');
s.close();
console.log('1 test passed');
