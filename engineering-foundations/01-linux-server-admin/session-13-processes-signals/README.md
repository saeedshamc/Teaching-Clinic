# جلسهٔ ۱۳ — Processes و Signals

## اهداف یادگیری
- ps/top/htop و /proc filesystem
- nice/renice برای first process
- signals: TERM/INT/KILL/HUP/USR1
- background jobs و nohup

## پیش‌نیازها
- جلسه‌های ۴–۱۲

## مدت پیشنهادی: ۶۰ دقیقه

## مبحث ۱ — process چیست؟

هر process: PID، PPID (parent)، state (R/S/D/Z)، user، command. `/proc/<pid>/` همهٔ اطلاعات live را دارد.

```bash
ps -ef | head              # همهٔ processها
ps aux | grep nginx        # جستجو
ps -o pid,ppid,stat,%cpu,%mem,cmd -p <pid>   # جزئیات
top -b -n 1                # snapshot non-interactive
htop                       # interactive TUI
```

## مبحث ۲ — job control

```bash
sleep 300 &        # background → PID
jobs               # لیست
fg %1 / bg %1      # foreground/background
kill %1            # kill job
nohup cmd &        # بدون Hangup signal — برای SSH disconnect
setsid cmd &       # session جدید — detach کامل
disown %1          # job را از job table حذف
```

## مبحث ۳ — signals

| Signal | Number | معنی |
|---|---|---|
| SIGTERM | 15 | terminate gracefully (default kill) |
| SIGINT | 2 | Ctrl+C — interrupt |
| SIGKILL | 9 | kill فوری — **قابل catch نیست** |
| SIGHUP | 1 | hangup — reload config در daemons |
| SIGUSR1/2 | 10/12 | custom — app-defined |
| SIGSTOP/CONT | 19/18 | pause/resume |

```bash
kill -TERM <pid>    # polite
kill -9 <pid>       # force — آخرین راه
kill -HUP <pid>     # nhiều daemons config reload
kill -l             # لیست signalها
```

## مبحث ۴ — nice/renice

```bash
nice -n 10 heavy-job &    # priority پایین‌تر (nice value بالاتر = اولویت کمتر)
renice -n -5 -p <pid>     # اولویت بالاتر (نیازمند root برای منفی)
```

## مبحث ۵ — /proc deep dive

```bash
ls /proc/<pid>/
cat /proc/<pid>/status    # Name, State, PPid, Threads, VmRSS
cat /proc/<pid>/cmdline   # command (null-separated)
cat /proc/<pid>/fd/       # open file descriptors
cat /proc/loadavg         # load
cat /proc/meminfo | head  # memory
```

## کد
- `src/proc-lab.sh` — ps/kill/nice//proc drills در ef-lab
- `src/sig-demo.py` — Python signal handler (SIGINT/SIGTERM) — تست شد و graceful exit کرد

## چه چیزهایی خراب می‌شود
| مشکل | علت | راه‌حل |
|---|---|---|
| process زامبی (Z) | parent منتظر نیست | parent باید wait() کند |
| `kill: Operation not permitted` | process مال user دیگری | sudo یا همون user |
| process بعد از logout مرد | SIGHUP | `nohup` یا `setsid` |
| load high ولی CPU low | I/O wait | `top` ستون wa را چک کنید |
| SIGKILL data loss | force kill وسط write | اول SIGTERM، صبر، بعد KILL |

## بهترین Practices
- اول SIGTERM، ۱۰-۳۰ ثانیه صبر، بعد SIGKILL
- daemonها باید SIGTERM را handle کنند (graceful shutdown)
- `systemd` در عمل manage می‌کند — manual kill برای debug

## جمع‌بندی

Processes/signals را کردید — برای systemd و troubleshooting بعدی لازم است.

**جلسهٔ بعدی:** session-14 — cron و systemd timers

## لینک‌های مرتبط
- `Bash/session-XX` — job control در Bash
