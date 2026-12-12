'use strict';

const { isValid, extract, parse, stripTracking, normalize, isRelative } = require('./url');

const samples = ['https://Ex.COM:443/p?q=1#f', 'http://a.io/x?y=1#z', 'ftp://a.com', 'https://a.com:123456'];
console.log('=== جلسهٔ ۴۶: URL ===');
for (const value of samples) {
  console.log(`${value.padEnd(32)} valid=${isValid(value)}`);
}
console.log('');
console.log(`parse → ${JSON.stringify(parse('https://Ex.COM:8443/p?q=1#f'))}`);
console.log(`extract → ${JSON.stringify(extract('به https://a.com/x و http://b.io مراجعه کن'))}`);
console.log(`stripTracking → ${JSON.stringify(stripTracking('https://a.com/x?utm_source=t&id=7'))}`);
console.log(`normalize → ${JSON.stringify(normalize('HTTPS://A.com:443/x'))}`);
console.log(`isRelative('/x') → ${isRelative('/x')}`);
console.log('');
console.log('=== مقایسه با URL استاندارد ===');
try {
  const parsed = new URL('https://Ex.COM:8443/p?q=1#f');
  console.log(`URL API → host=${parsed.host} pathname=${parsed.pathname} port=${parsed.port} search=${parsed.search}`);
  console.log(`URL API برای 'https://a b.com' → ${(() => { try { new URL('https://a b.com'); return 'پذیرفته'; } catch (e) { return e.name; } })()}`);
} catch (err) {
  console.log(`URL API → ${err.name}: ${err.message}`);
}
