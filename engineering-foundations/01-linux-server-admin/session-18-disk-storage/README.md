# جلسهٔ ۱۸ — Disk و Storage

## اهداف یادگیری
- df/du/lsblk — بررسی مصرف دیسک
- inode vs block usage
- partition/format/mount concepts
- LVM و filesystem types overview
- یافتن و پاک کردن فایل‌های بزرگ

## پیش‌نیازها
- جلسهٔ ۵ (filesystem)، ۷ (find)

## مدت پیشنهادی: ۶۰ دقیقه

## مبحث ۱ — df و du

```bash
df -h              # filesystem usage (human)
df -i              # inode usage — جدا از space!
df -hT             # با type
du -sh /var/log    # حجم یک dir
du -sh /* | sort -rh | head   # بزرگ‌ترین top-level
du -h --max-depth=1 /var | sort -rh | head
ncdu /             # interactive TUI (apt install ncdu)
```

**نکته:** df و du اعداد متفاوت می‌دهند — df filesystem-level (reserved blocks)، du فقط فایل‌های قابل دسترس.

## مبحث ۲ — inode

```bash
df -i              # inode usage
find . -xdev -type f | wc -l   # count files
# inode exhaustion: fileهای خیلی کوچک زیاد → df فضای خالی ولی نمی‌توانید فایل بسازید
```

## مبحث ۳ — block devices و partitions

```bash
lsblk -o NAME,SIZE,TYPE,FSTYPE,MOUNTPOINT
fdisk -l /dev/sda          # partition table (read-only)
parted /dev/sda print
blkid                     # UUID ها
```

## مبحث ۴ — ساخت و mount کردن (ef-vm)

```bash
# disk جدید → partition → filesystem → mount
fdisk /dev/sdb           # n, p, w
mkfs.ext4 /dev/sdb1
mkdir /mnt/data
mount /dev/sdb1 /mnt/data
# persistent: /etc/fstab با UUID (blkid)
UUID=xxxx /mnt/data ext4 defaults 0 2
mount -a                 # test fstab
```

## مبحث ۵ — LVM overview

```
Physical Volume (PV) → Volume Group (VG) → Logical Volume (LV) → filesystem
```

```bash
pvcreate /dev/sdb1
vgcreate vg0 /dev/sdb1
lvcreate -L 50G -n data vg0
mkfs.ext4 /dev/vg0/data
```

مزیت: resize آنلاین، snapshot.

## مبحث ۶ — filesystem types

| FS | استفاده |
|---|---|
| ext4 | default لینوکس — stable |
| xfs | بزرگ و performant — RHEL default |
| btrfs | CoW، snapshots، RAID — پیچیده‌تر |
| tmpfs | RAM filesystem — /tmp, /run |
| nfs/cifs | network mounts |

## کد
- `src/disk-inspect.sh` — بازرسی کامل دیسک (read-only)
- `src/diskreport.py` + tests — parse `du -sh` و رتبه‌بندی (۴ تست پاس)

**توجه:** `disk-inspect.sh` روی Windows کند است (du روی /) — در ef-lab/VM اجرا کنید.

## چه چیزهایی خراب می‌شود
| مشکل | علت | راه‌حل |
|---|---|---|
| df پر ولی du کم | deleted-but-open files | `lsof +L1` یا restart process |
| inode full | فایل‌های خیلی زیاد کوچک | پاک کردن فایل‌های بلااستفاده |
| mount hung | NFS unreachable | `umount -f` یا `soft` mount option |
| fstab error | UUID غلط | `blkid` دوباره چک کنید، `nofail` اضافه کنید |
| disk SMART error | hardware | `smartctl -a /dev/sda` |

## بهترین Practices
- `nofail` برای non-critical mounts در fstab
- monitoring: `node_exporter` disk metrics (جلسهٔ ۲۸)
- `ncdu` برای audit دوره‌ای
- LVM برای flexibility، partition ساده برای سادگی

## جمع‌بندی

Disk/storage را پوشش دادید — برای troubleshooting بعدی.

**جلسهٔ بعدی:** session-19 — networking fundamentals

## لینک‌های مرتبط
- `Network/` — دورهٔ Network
