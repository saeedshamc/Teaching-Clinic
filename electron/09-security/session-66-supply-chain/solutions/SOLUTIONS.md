# پاسخ‌ها

## آسان
1. `npm audit --audit-level=critical` یا filter روی `vulnerabilities.critical > 0`
2. `npm-shrinkwrap.json` برای published packages است — lockfile را برای npm publish publish می‌کند؛ `package-lock.json` فقط برای dev است.

## متوسط
3. ```yaml
   - run: npm ci
   - run: npm audit --audit-level=high
   - run: node check-deps.js
   ```
4. در `check-deps.js` licenses را از package.json هر package بخوانید و GPL/AGPL را flag کنید.

## سخت
5. Socket.dev API: `POST https://api.socket.dev/v0/scan` با `{"action":"SCAN","manifest":[...]}`
6. ```js
   const fs=require('fs'),path=require('path');
   const dirs=fs.readdirSync('node_modules');
   for(const d of dirs){
     const pj=path.join('node_modules',d,'package.json');
     if(fs.existsSync(pj)){
       const p=JSON.parse(fs.readFileSync(pj));
       if(p.scripts?.postinstall) console.log(d+': '+p.scripts.postinstall);
     }
   }
   ```
