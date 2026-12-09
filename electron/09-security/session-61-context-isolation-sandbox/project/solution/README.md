# پاسخ پروژه

در main.js یک `ALLOWED = new Set(['ls','pwd','date','whoami'])` تعریف کنید.
IPC handler ورودی را split کند، اولین token را چک کند، و با
`execFile(cmd, args, {shell:false, timeout:5000})` اجرا کند.
در preload فقط `run(cmdline)` expose کنید.
