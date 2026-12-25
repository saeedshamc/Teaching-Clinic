# جلسهٔ ۱۰ — ACL و Advanced Permissions

## اهداف یادگیری
- ACL چیست و چه زمانی از chmod بهتر است
- `setfacl`/`getfacl`، mask، default ACL
- مدل ارزیابی دسترسی POSIX ACL

## پیش‌نیازها
- جلسهٔ ۹ (permissions)

## مدت پیشنهادی: ۵۵ دقیقه

## مبحث ۱ — چرا ACL؟

chmod فقط ۳ category دارد: owner/group/other. اگر بخواهید به **یک کاربر خاص** یا **یک گروه خاص** دسترسی بدهید بدون تغییر group فایل — ACL لازم است.

## مبحث ۲ — setfacl/getfacl

```bash
setfacl -m u:alice:rw file       # alice: read+write
setfacl -m g:devteam:rwx dir     # group devteam: rwx
setfacl -m o::r file             # other: read only
getfacl file                     # نمایش ACL
setfacl -x u:alice file          # حذف entry
setfacl -b file                  # پاک کردن همهٔ ACL (back to basic)
```

## مبحث ۳ — mask

mask حداکثر دسترسی group-class (named users + named groups + owning group) را محدود می‌کند:

```bash
setfacl -m m::r file    # mask=read → همهٔ group-class فقط r
```

وقتی `ls -l` علامت `+` نشان می‌دهد یعنی ACL دارد.

## مبحث ۴ — default ACL

روی directory، default ACL به فایل‌های جدید inherit می‌شود:

```bash
setfacl -d -m u:alice:rwx shared_dir
# هر فایل جدید در shared_dir ACL/alice:rwx می‌گیرد
```

## مبحث ۵ — ترتیب ارزیابی

1. owner entry → اگر match، تمام
2. named user entry → با mask محدود می‌شود
3. owning group یا named group → با mask
4. other entry

`src/aclcheck.py` این منطق را مدل می‌کند — ۵ تست pytest پاس.

## کد
- `src/acl-lab.sh` — setfacl/getfacl روی lab (نیازمند root در ef-lab)
- `src/aclcheck.py` + `test_aclcheck.py` — ارزیابی ACL با mask

## چه چیزهایی خراب می‌شود
| مشکل | علت | راه‌حل |
|---|---|---|
| `setfacl: command not found` | پکیج acl نصب نیست | `apt install acl` |
| ACL اعمال نشد | filesystem از ACL پشتیبانی نمی‌کند | ext4/xfs/btrfs OK؛ بعضی FS نه |
| mask دسترسی را کم کرد | mask limiting | `getfacl` را چک کنید |
| default ACL روی فایل‌های قدیمی اعمال نشد | فقط فایل‌های جدید | باید روی موجودها جدا setfacl کنید |

## بهترین Practices
- برای share کردن با چند کاربر خاص → ACL به‌جای chmod 777
- `getfacl -R dir > acl-backup.txt` برای backup
- mask را فراموش نکنید — source رایج باگ

## جمع‌بندی

ACL برای دسترسی‌های fine-grained — مدل ارزیابی را با کد تست کردید.

**جلسهٔ بعدی:** session-11 — sudo و privilege escalation

## لینک‌های مرتبط
- `06-web-cyber-security/session-137` — privilege escalation در وب
