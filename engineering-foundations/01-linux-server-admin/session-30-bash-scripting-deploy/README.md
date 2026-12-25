# جلسهٔ ۳۰ — Bash Scripting برای Deploy

## اهداف یادیری
- اصول Bash scripting ایمن: `set -euo pipefail`، quoting، `$(...)`
- توابع کمکی: logging، error handling، idempotent operations
- اسکریپت deploy واقعی برای Node، Python و Docker
- deploy pattern: `current` symlink، rollback، health check

## پیش‌نیازها
- جلسه‌های ۴-۷ (shell، text tools)، ۲۹ (backup scripts)

## مدت پیشنهادی: ۸۰ دقیقه

## مبحث ۱ — اصول Bash ایمن

```bash
#!/usr/bin/env bash
set -euo pipefail        # هر خطا → exit؛ متغیر unset → error؛ pipe fail → error
echo "$var"              # همیشه quote — از word splitting جلوگیری
```

## مبحث ۲ — الگوهای کلیدی

| الگو | چرا |
|---|---|
| `set -euo pipefail` | fail-fast |
| `cmd || die "msg"` | error message واضح |
| `local var` در توابع | جلوگیری از leak |
| `mktemp -d` + trap | cleanup خودکار |
| `rsync -a --delete` | idempotent sync |
| `mv tmp dest` | atomic write |

## مبحث ۳ — lib.sh (توابع کمکی)

- `log()` / `die()` — logging ساختاریافته
- `need cmd "hint"` — بررسی dependency قبل از اجرا
- `ensure_dir` / `write_file` / `rsync_or_copy`

## مبحث ۴ — deploy-app.sh

سه نوع deploy:

```bash
./deploy-app.sh python python-app /srv/myapp    # venv + pip + copy
./deploy-app.sh node   node-app   /srv/myapp    # npm ci + copy
./deploy-app.sh docker docker-app /srv/myapp    # docker build
```

Idempotent: اجرای دوباره همان نتیجه را می‌دهد. `bogus` type رد می‌شود.

## مبحث ۵ — deploy pattern برای production

```bash
# ۱. build در CI (نه روی سرور)
# ۲. rsync artifact به /srv/app/releases/<version>
# ۳. ln -sfn releases/<version> current   (atomic switch)
# ۴. systemctl restart app
# ۵. health check → اگر fail، rollback به release قبلی
```

## مبحث ۶ — safety rules

- هرگز `rm -rf "$var"` بدون چک — از `[[ -n "$var" && -d "$var" ]]` استفاده کنید
- destructive commands را با کامنت `# DESTRUCTIVE:` علامت بزنید
- `set -u` خطاهای typo در متغیر را می‌گیرد
- `trap cleanup EXIT` برای temp files

## کد
- `src/lib.sh` — توابع کمکی reusable
- `src/deploy-app.sh` — deploy script سه‌نوعه
- `src/node-app/`، `src/python-app/`، `src/docker-app/` — نمونه اپ‌ها
- `src/test_deploy.sh` — verify ✅ PASSED

**توجه:** deploy روی VPS واقعی در این محیط انجام نشد — اسکریپت‌ها در Git Bash با `mktemp` verify شدند. `docker` build فقط syntax-level است (daemon در دسترس نیست).

## چه چیزهایی خراب می‌شود
| مشکل | علت | راه‌حل |
|---|---|---|
| script نصفه‌کاره می‌ایستد | `set -e` + خطای خاموش | لاگ verbose، `set -x` برای debug |
| deploy ناقص | rsync بدون verify | health check بعد deploy |
| symlink خراب | cutover قبل از آماده شدن | build کامل → بعد symlink |
| disk پر در releases | retention نامحدود | فقط N release نگه دارید |
| npm install کند | بدون cache | `npm ci` + cache در CI |
| python venv fail | pip قدیمی | `python -m ensurepip` |

## بهترین Practices checklist
- [ ] `#!/usr/bin/env bash` + `set -euo pipefail` در همهٔ اسکریپت‌ها
- [ ] همهٔ متغیرها quote شده
- [ ] idempotent — اجرای دوباره امن
- [ ] destructive ops علامت‌گذاری شده
- [ ] health check بعد deploy
- [ ] rollback path دارد

## جمع‌بندی

این جلسه ماژول Linux را کامل کرد — فاز ۲ (جلسات ۱۶–۳۰) تمام است.

**ماژول بعدی:** 02-cicd — فاز ۳ (جلسات ۳۱–۵۰)

## لینک‌های مرتبط
- `dotnet/19-devops-cloud` — CI/CD در دات‌نت
- session-29 — backup scripts همین الگو را دارند
