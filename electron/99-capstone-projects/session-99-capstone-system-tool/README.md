# جلسه ۹۹ — Capstone: ابزار سیستمی (System Monitor)

## اهداف یادگیری
- ترکیب native modules و system APIs
- Real-time monitoring
- Process management
- System tray integration
- Alert system

## پیش‌نیازها
- جلسه‌های ۵۴-۶۰: native modules و child processes
- جلسه‌های ۳۴-۴۲: tray, menu, dialogs

## مدت زمان پیشنهادی
۹۰ دقیقه

## مشخصات اپ

یک System Monitor کامل با:
- ✅ CPU/Memory/Disk usage real-time
- ✅ Process list با sorting
- ✅ Kill process
- ✅ System tray با mini stats
- ✅ Alert thresholds
- ✅ Historical data (graph)
- ✅ Export report

## معماری

```
main/
├── index.js          # app + window management
├── services/
│   ├── monitor.js    # system stats collection
│   ├── processes.js  # process management
│   └── alerts.js     # threshold alerts
├── tray.js           # system tray
preload/
└── index.js          # IPC bridge
renderer/
├── index.html        # dashboard UI
├── app.js            # charts + updates
└── style.css
```

## System Stats Collection

```js
// Node.js — os module
const os = require("os");

function getStats() {
  return {
    cpu: {
      usage: getCPUUsage(), // custom calculation
      cores: os.cpus().length,
      model: os.cpus()[0].model,
    },
    memory: {
      total: os.totalmem(),
      free: os.freemem(),
      used: os.totalmem() - os.freemem(),
    },
    disk: getDiskUsage(), // child_process df/dir
    uptime: os.uptime(),
    loadAvg: os.loadavg(),
  };
}
```

## Process Management

```js
// child_process for ps/tasklist
const { exec } = require("child_process");

function getProcesses() {
  return new Promise((resolve) => {
    const cmd = process.platform === "win32" ? "tasklist" : "ps aux";
    exec(cmd, (err, stdout) => {
      resolve(parseProcesses(stdout));
    });
  });
}
```

## کد جلسه
`src/` — اپ کامل با monitoring dashboard.

## نکات
- Polling interval (۲ ثانیه)
- Chart با canvas (بدون library)
- Tray tooltip با stats
- Alert با Notification
- Sort/filter processes

## جمع‌بندی
- System monitor = real-time data + visualization
- child_process برای system commands
- Tray برای background monitoring
- جلسه بعد: Production Capstone
