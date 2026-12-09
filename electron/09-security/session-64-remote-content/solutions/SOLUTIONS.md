# پاسخ‌ها

## آسان
1. ```js
   const ALLOWED_DOMAINS = new Set(['example.com','trusted.com']);
   if(!ALLOWED_DOMAINS.has(parsed.hostname)) throw new Error('domain not allowed');
   ```
2. ```js
   remoteSession.setCertificateVerifyProc((req, cb)=>cb(-3)); // reject all
   ```

## متوسط
3. در `will-navigate`: `if(new URL(navUrl).origin !== new URL(initialUrl).origin) e.preventDefault()`
4. `remoteSession.webRequest.onBeforeRequest({urls:['*://*/*']},(d,cb)=>{cb({cancel:BLOCKED.some(b=>d.url.includes(b))})})`

## سخت
5. `const view = new WebContentsView({webPreferences:{sandbox:true,nodeIntegration:false}})` + `win.contentView.addChildView(view)`
6. `remoteSession.setProxy({proxyRules:'...'})` + `app.on('login',(e,u,p)=>{...})`
