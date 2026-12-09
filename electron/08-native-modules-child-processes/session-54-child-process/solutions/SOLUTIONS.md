# پاسخ‌ها
## آسان
1. `execFile(cmd,args)` به‌جای `exec(cmd+args)`
2. `{timeout:10000}` در options
## متوسط
3. Map<id,proc> + UI list + kill button
4. `env:{...process.env,CUSTOM:"value"}` در spawn options
## سخت
5. worker pool با `p-limit`
6. `node-pty` package برای pseudo-terminal
