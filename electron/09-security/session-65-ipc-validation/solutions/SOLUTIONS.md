# پاسخ‌ها

## آسان
1. ```js
   const SettingsSchema = z.object({
     theme: z.enum(['light','dark']),
     fontSize: z.number().min(8).max(72)
   });
   safeHandle('settings:update', SettingsSchema, handler);
   ```
2. `limiter.check(channel + ':' + e.sender.id)`

## متوسط
3. ```js
   const TRUSTED = new Set(['/index.html']);
   function trustedOnly(channel,schema,handler){
     ipcMain.handle(channel,(e,input)=>{
       const url=e.senderFrame.url;
       if(!TRUSTED.has(new URL(url).pathname)) throw new Error('untrusted frame');
       // ... validation + handler
     });
   }
   ```
4. ```js
   const SENSITIVE=/password|token|secret|key/i;
   function sanitize(v){
     if(typeof v==='string'&&SENSITIVE.test(v)) return '[REDACTED]';
     if(Array.isArray(v)) return v.map(sanitize);
     if(v&&typeof v==='object') return Object.fromEntries(Object.entries(v).map(([k,x])=>[k,SENSITIVE.test(k)?'[REDACTED]':sanitize(x)]));
     return v;
   }
   ```

## سخت
5. ```js
   for(let i=0;i<1000;i++){
     const input={title:Math.random().toString(36),tags:Math.random()<.5?'bad':[],priority:Math.random()<.5?'x':'high'};
     try{await window.api.addNote(input.title,input.tags,input.priority)}catch{}
   }
   ```
6. `Map<channel,{fails:number,resetAt:number}>` — اگر fails>10 در 60s → throw 'circuit open'
