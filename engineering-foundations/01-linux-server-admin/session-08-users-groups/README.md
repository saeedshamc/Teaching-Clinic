# جلسهٔ ۸ — Users و Groups

## اهداف یادگیری
- `/etc/passwd`، `/etc/group`، `/etc/shadow` ساختار
- `useradd`، `usermod`، `groupadd`، `passwd`
- primary vs supplementary groups
- `su` و `sudo` (جزئیات sudo در جلسهٔ ۱۱)

## پیش‌نیازها
- جلسه‌های ۴–۷

## مدت پیشنهادی: ۶۰ دقیقه

## مبحث ۱ — سه فایل کلیدی

```
/etc/passwd   name:x:uid:gid:gecos:home:shell
/etc/group    groupname:x:gid:members
/etc/shadow   name:hash:lastchange:min:max:warn:inactive:expire
```

- `x` در passwd یعنی پسورد در `/etc/shadow` است (نه passwd)
- UID 0=root، ۱–۹۹۹=system، ۱۰۰۰+=normal users
- GIDهای مشابه

## مبحث ۲ — ساخت user و group

```bash
groupadd devteam                          # گروه جدید
useradd -m -s /bin/bash alice             # user با home و bash
useradd -m -s /bin/bash -G devteam carol  # + عضویت در devteam
usermod -aG devteam bob                   # append به گروه
gpasswd -d bob devteam                    # حذف از گروه
passwd alice                              # تغییر پسورد
usermod -L alice                          # lock (disable login)
usermod -U alice                          # unlock
userdel -r alice                          # حذف user + home
```

## مبحث ۳ — بررسی

```bash
id alice          # uid, gid, groups
id                # خودتان
groups alice      # گروه‌های کاربر
grep alice /etc/passwd
getent passwd alice   # از همهٔ sources (NSS)
```

## مبحث ۴ — su vs sudo

```bash
su - alice        # switch user (پسورد alice می‌خواهد)
sudo -u alice cmd # run as alice (اگر sudoer باشید)
```

## کد
- `src/user-inspect.sh` — inspection امن (هرجا)
- `src/user-lab.sh` — ساخت devteam/alice/bob/carol — **فقط داخل ef-lab با root**

## چه چیزهایی خراب می‌شود
| مشکل | علت | راه‌حل |
|---|---|---|
| `useradd: command not found` | minimal image | `apt install passwd` یا image کامل‌تر |
| user ساخت ولی login نمی‌شود | shell=nologin یا locked | `usermod -s /bin/bash -U` |
| group membership اعمال نشد | باید relogin | `newgrp devteam` یا relogin |
| پسورد کار نمی‌کند | shadow hash | `passwd user` دوباره |

## بهترین Practices
- برای service accounts: `useradd -r -s /usr/sbin/nologin svc`
- کاربر عادی به groupهای لازم فقط با `-aG` (بدون -G تنها)
- password policy را با `chage`/`passwd` کنترل کنید

## جمع‌بندی

مدیریت users/groups را روی lab واقعی یاد گرفتید.

**جلسهٔ بعدی:** session-09 — file permissions و ownership

## لینک‌های مرتبط
- `Bash/` — user management commands
