# پاسخ‌ها
## آسان
1. `env:{...process.env,CUSTOM:"value"}` در fork options
2. `stdio:"pipe"` + `child.stdout.on("data")`
## متوسط
3. least-loaded worker selection
4. `child.postMessage({type:"shutdown"})` + wait
## سخت
5. `fs.watch` در utility process
6. `ffmpeg` sidecar در utility process
