const http = require('http');
const s = http.createServer((q,r)=>{r.end('ok\n')});
s.listen(0);
module.exports = s;
if (require.main === module) console.log('server stub');
