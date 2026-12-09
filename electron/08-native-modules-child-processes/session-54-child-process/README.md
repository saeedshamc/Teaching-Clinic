# جلسه ۵۴ — child_process

## اهداف یادگیری
- `child_process.spawn` و `exec` در main
- اجرای دستورات سیستم‌عامل
- stdout/stderr capture
- timeout و kill
- IPC برای process communication
- security considerations

## پیش‌نیازها
- جلسه ۵۳: Networking Capstone

## مدت زمان پیشنهادی
۵۰ دقیقه

## spawn vs exec

```js
const { spawn, exec, execFile } = require("child_process");

// spawn — stream-based، مناسب برای long-running
const proc = spawn("git", ["status"], { cwd: "D:/project" });
proc.stdout.on("data", d => console.log(d.toString()));
proc.stderr.on("data", d => console.error(d.toString()));
proc.on("close", code => console.log("Exit:", code));

// exec — buffer-based، مناسب برای short commands
exec("dir", (err, stdout, stderr) => {
  console.log(stdout);
});

// execFile — بدون shell، امن‌تر
execFile("git", ["status"], (err, stdout) => {});
```

## Security

- همیشه `execFile` یا `spawn` با array args (نه `exec` با string concat)
- validate user input قبل از pass به command
- از `shell: false` استفاده کنید (default)

## کد جلسه
`src/` — process runner UI

```bash
cd src && npm install && npm start
```

## خطاهای رایج
- `exec` با user input → command injection
- فراموش کردن `proc.on("error")` → unhandled exception
- zombie processes → kill در quit

## جمع‌بندی
- spawn برای stream، exec برای simple
- execFile برای security
- kill و timeout management
- جلسه بعد: Worker Threads
