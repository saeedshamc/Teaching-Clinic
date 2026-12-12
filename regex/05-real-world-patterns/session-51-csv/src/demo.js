'use strict';

const { splitCSV, toCSVLine, toCSVLineSafe, columnCounts } = require('./csv_tools');

console.log('=== جلسهٔ ۵۱: CSV ===');
const rows = [
  'name,city,note',
  'ali,"Tehran, Iran","say ""hi"""',
  'sara,Shiraz,',
];
for (const row of rows) {
  console.log(`${row.padEnd(38)} → ${JSON.stringify(splitCSV(row))}`);
}
console.log('');
console.log(`toCSVLine → ${toCSVLine(['a', 'b,c', 'say "hi"'])}`);
console.log(`columnCounts → ${JSON.stringify(columnCounts(rows))}`);
console.log('');
console.log('=== مقایسه با split ساده ===');
const line = 'ali,"Tehran, Iran",x';
console.log(`split(',')          → ${JSON.stringify(line.split(','))}`);
console.log(`splitCSV            → ${JSON.stringify(splitCSV(line))}`);
console.log('');
console.log('=== فیلد نقل‌قولی چندخطی ===');
const multiline = 'a,"line1\nline2",b';
console.log(`رشته → ${JSON.stringify(multiline)}`);
console.log(`splitCSV → ${JSON.stringify(splitCSV(multiline))}`);
