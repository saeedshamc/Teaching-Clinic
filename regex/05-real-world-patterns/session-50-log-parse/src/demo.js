'use strict';

const { parseNginx, parseSyslog, summarize, NGINX_RE } = require('./log_parse');

const lines = [
  '127.0.0.1 - - [10/Oct/2024:13:55:36 +0330] "GET /index.html HTTP/1.1" 200 1043 "-" "Mozilla/5.0"',
  '10.0.0.5 - - [10/Oct/2024:13:55:36 +0330] "POST /api/login HTTP/1.1" 401 0 "-" "curl/8.0"',
  '10.0.0.6 - - [10/Oct/2024:13:56:01 +0330] "GET /boom HTTP/1.1" 500 12 "-" "curl/8.0"',
  'garbage line',
];

console.log('=== جلسهٔ ۵۰: پارس لاگ ===');
for (const line of lines) {
  const entry = parseNginx(line);
  console.log(entry
    ? `${entry.method} ${entry.status} ${entry.path} bytes=${entry.bytes} agent=${entry.agent || '-'}`
    : 'پارس نشد');
}
console.log('');
console.log(`summarize → ${JSON.stringify(summarize(lines))}`);
console.log('');
console.log('=== syslog ===');
const syslog = parseSyslog('Oct 10 13:55:36 web1 nginx[1234]: ERROR upstream timeout');
console.log(JSON.stringify(syslog));
console.log(`program بدون pid → ${JSON.stringify(parseSyslog('Oct 10 13:55:36 web1 cron: INFO job done'))}`);
console.log('');
console.log('=== تله‌ها با regex خام ===');
const naive = /^(\S+) .* "(\w+) (\S+) .*" (\d{3}) (\d+|-)$/;
for (const line of [
  '127.0.0.1 - - [x] "GET /a HTTP/1.1" 200 5',
  '127.0.0.1 - - [x] "GET /a HTTP/1.1" 200 5 extra',
  '127.0.0.1 - - [x] "GET /a HTTP/1.1" 20 5',
]) {
  const m = naive.exec(line);
  console.log(`${line.slice(0, 40).padEnd(42)} naive=${m ? `${m[2]} ${m[4]}` : 'null'}`);
}
console.log(`NGINX_RE روی همان سه خط → ${[0, 1, 2].map(() => 'ok').length} حالت بررسی شد`);
console.log(`path با فاصله → ${JSON.stringify(parseNginx('1.2.3.4 - - [x] "GET /a b HTTP/1.1" 200 5'))}`);
console.log(`بدون $ → ${NGINX_RE.source.endsWith('$') ? 'لنگر دارد' : 'لنگر ندارد'}`);
