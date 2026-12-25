# جلسهٔ ۵ — سلسله‌مراتب Filesystem لینوکس

## اهداف یادگیری
- FHS (Filesystem Hierarchy Standard)
- inode و symlink vs hardlink
- mount concepts و df/lsblk

## پیش‌نیازها
- جلسهٔ ۴

## مدت پیشنهادی: ۶۰ دقیقه

## مبحث ۱ — FHS

```
/           root filesystem
├── bin/    binaryهای essential (ls, cp)
├── boot/   kernel + bootloader
├── dev/    device files (/dev/sda, /dev/null)
├── etc/    config files سیستم
├── home/   home users (/home/saeed)
├── lib/    shared libraries
├── proc/   virtual — process/kernel info
├── root/   home(root user)
├── run/    runtime data (pids, sockets)
├── sbin/   system binaries (fdisk, init)
├── srv/    service data
├── sys/    virtual — kernel objects
├── tmp/    temporary (پاک می‌شود)
├── usr/    user programs (/usr/bin, /usr/local)
└── var/    variable data: logs, cache, spool, lib
```

## مبحث ۲ — inode

هر فایل یک inode دارد: metadata (permissions, owner, size, timestamps, block pointers). filename فقط pointer به inode است.

```bash
ls -i file        # inode number
stat file         # همهٔ metadata
```

## مبحث ۳ — symlink vs hardlink

```bash
ln -s target link      # symlink — مثل shortcut ویندوز، می‌تواند cross-filesystem
ln target hardlink     # hardlink — همان inode، نمی‌تواند cross-filesystem
```

- symlink می‌تواند به directory یا nonexistent اشاره کند
- hardlink فقط به file و فقط همان filesystem
- حذف symlink اصلی، target را پاک نمی‌کند؛ حذف hardlink آخرین، data پاک می‌شود

## مبحث ۴ — mount

```bash
lsblk               # block devices tree
findmnt /           # mount points
mount | grep sda    # چه چیزی کجا mount شده
df -h               # filesystem usage
```

`/proc/mounts` هم mount table است.

## مبحث ۵ — /proc و /sys

virtual filesystems — اطلاعات live kernel:
```bash
cat /proc/cpuinfo | head
cat /proc/meminfo | head
uptime              # load average از /proc/loadavg
```

## چه چیزهایی خراب می‌شود
| مشکل | علت | راه‌حل |
|---|---|---|
| `No space left` | / پر شده (مثلاً /var/log) | `df -h` و `du -sh /var/*` |
| فایل در دو جا دیده می‌شود | bind mount/symlink | `findmnt` و `ls -la` |
| hardlink کار نمی‌کند | cross-filesystem | باید همان fs باشد |

## کد
- `src/fs-inspect.sh` — جمع‌آوری اطلاعات filesystem
- `src/link-demo.sh` — symlink/hardlink demo امن در /tmp

## جمع‌بندی

ساختار FHS و inode/symlink/mount را فهمیدید — برای sessions بعدی permissions و storage.

**جلسهٔ بعدی:** session-06 — text tools: grep/sed/awk

## لینک‌های مرتبط
- `Bash/` — متن‌پردازی در Bash
- `SQL/` — برای مفاهیم data بعداً
