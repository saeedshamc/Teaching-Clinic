'use strict';

const { SUPPORT_PROBES, explain, summary, flavorSupport } = require('./explain');

const patterns = ['^\\d+$', '(?<w>[a-z]+)', 'a++', 'a|.'];
console.log('=== جلسهٔ ۴۲: خواندن الگو مثل regex101 ===');
for (const pattern of patterns) {
  console.log(`الگو: ${pattern}`);
  for (const token of explain(pattern)) {
    console.log(`    ${token.type.padEnd(10)} ${token.value}`);
  }
  const info = summary(pattern);
  console.log(`    جمع: ${info.tokens} توکن، ${JSON.stringify(info.counts)}`);
  console.log('');
}

console.log('=== پشتیبانی JS ===');
for (const [name, pattern] of Object.entries(SUPPORT_PROBES)) {
  console.log(`${name.padEnd(16)} ${JSON.stringify(flavorSupport(pattern))}`);
}
