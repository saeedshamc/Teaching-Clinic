# جلسهٔ ۱۲ — Package Management: apt و dnf

## اهداف یادگیری
- apt/dpkg روی Debian/Ubuntu، dnf/rpm روی Fedora/RHEL
- update vs upgrade vs dist-upgrade
- repositories، holding، autoremove
- پکیج از source / snap / flatpak overview

## پیش‌نیازها
- جلسه‌های ۴–۱۱

## مدت پیشنهادی: ۶۰ دقیقه

## مبحث ۱ — apt/dpkg (Debian/Ubuntu)

دو لایه:
- **apt** = high-level (dependencies, repositories)
- **dpkg** = low-level (install/unpack .deb)

```bash
apt-get update                  # refresh package lists (لیست‌ها را می‌گیرد — نصب نمی‌کند)
apt-get upgrade                 # upgrade همهٔ پکیج‌های نصب‌شده
apt-get dist-upgrade            # + حذف/نصب در صورت نیاز dependency
apt-get install nginx curl jq
apt-get remove nginx            # حذف ولی config می‌ماند
apt-get purge nginx             # حذف + config
apt-get autoremove              # حذف dependencies بلااستفاده
apt-get clean                   # پاک کردن cache دانلودها
```

## مبحث ۲ — اطلاعات پکیج

```bash
apt-cache search nginx
apt-cache policy nginx          # نسخهٔ کاندید و repository
dpkg -l | grep nginx            # installed packages
dpkg -L nginx                   # فایل‌های پکیج
dpkg -S /usr/sbin/nginx         # کدام پکیج owns this file
apt-mark hold nginx             # prevent upgrades
apt-mark unhold nginx
```

## مبحث ۳ — repositories

```bash
cat /etc/apt/sources.list.d/*.list /etc/apt/sources.list 2>/dev/null
add-apt-repository ppa:...      # PPA (Ubuntu)
apt-get update                  # بعد از تغییر repo
```

## مبحث ۴ — dnf/rpm (Fedora/RHEL/CentOS)

```bash
dnf check-update                # معادل apt-get update
dnf upgrade                     # upgrade
dnf install nginx
dnf remove nginx
dnf info nginx                  # جزئیات
rpm -qa | grep nginx            # installed
rpm -ql nginx                   # files
dnf history                    # history تراکنش‌ها
dnf versionlock add nginx      # hold
```

`src/dnf-reference.sh` معادل‌های apt→dnf را چاپ می‌کند.

## مبحث ۵ — راه‌های دیگر نصب

| روش | وقتی |
|---|---|
| apt/dnf | استاندارد — همیشه اول |
| snap | Canonical packages (cross-distro) |
| flatpak | desktop apps |
| source compile | وقتی در repo نیست — آخرین راه |
| Docker image | isolation کامل |

## کد
- `src/pkg-lab.sh` — update/search/install/info/hold روی ef-lab
- `src/dnf-reference.sh` — cheat sheet apt↔dnf

## چه چیزهایی خراب می‌شود
| مشکل | علت | راه‌حل |
|---|---|---|
| `Unable to locate package` | lists قدیمی | `apt-get update` اول |
| dependency conflicts | نسخه‌های ناسازگار | `apt-get -f install` |
| disk full during install | / پر | `apt-get clean` + `journalctl --vacuum` |
| broken packages | نصب نیمه‌کاره | `dpkg --configure -a` |
|-held package upgrade نمی‌شود | hold فراموش شده | `apt-mark showhold` |

## بهترین Practices
- `apt-get update && apt-get upgrade` را جدا اجرا کنید (update فقط lists است)
- `-y` در automation + `DEBIAN_FRONTEND=noninteractive`
- نسخهٔ production را pin کنید (`apt-get install nginx=1.24.*`)
- `apt-get -s` برای simulate قبل از execute

## جمع‌بندی

apt/dnf را برای نصب و مدیریت پکیج‌ها مسلط شدید.

**جلسهٔ بعدی:** session-13 — processes و signals

## لینک‌های مرتبط
- `Docker/` — image-based deployment جایگزین
