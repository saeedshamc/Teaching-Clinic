'use strict';

const { parseLog, summarize, report, toCSV } = require('./logtool');

const LOG = [
  '10.0.0.1 - - [10/Oct/2024:13:55:36 +0330] "GET /a HTTP/1.1" 200 100 "-" "curl/8"',
  '10.0.0.1 - - [10/Oct/2024:13:56:00 +0330] "GET /a HTTP/1.1" 200 50 "-" "curl/8"',
  '10.0.0.2 - - [10/Oct/2024:13:57:00 +0330] "POST /b HTTP/1.1" 404 10 "-" "curl/8"',
  '10.0.0.3 - - [10/Oct/2024:13:58:00 +0330] "GET /c HTTP/1.1" 500 20 "-" "curl/8"',
  '10.0.0.4 - - [10/Oct/2024:13:58:30 +0330] "GET /d HTTP/1.1" 200 999999 "-" "bot"',
  'Oct 10 13:59:00 web1 nginx[12]: ERROR upstream timeout',
  'Oct 10 14:00:00 web1 cron: INFO job done',
  'garbage line',
].join('\n');

const result = parseLog(LOG);
console.log(report(result));
console.log('');
console.log(`خطاها → ${JSON.stringify(result.errors)}`);
console.log('');
console.log('=== خلاصه ===');
console.log(JSON.stringify(summarize(result.entries), null, 0));
console.log('');
console.log('=== CSV ===');
console.log(toCSV(result.entries).split('\n').slice(0, 3).join('\n'));
