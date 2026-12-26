# جلسهٔ ۴۸ — Rollbacks و Database-Safe Rollbacks

## اهداف یادگیری
- چرا rollback مهم است و چه زمانی لازم می‌شود
- application rollback vs database rollback
- expand-contract pattern برای DB-safe deploys
- rollback automation در pipeline

## پیش‌نیازها
- session-44 (rollback.sh)، 47 (strategies)

## مدت پیشنهادی: ۷۰ دقیقه

## مبحث ۱ — دو نوع rollback

| | Application rollback | Database rollback |
|---|---|---|
| چه برمی‌گردد | code/config | schema/data |
| سهولت | آسان (image/symlink قبلی) | سخت (data از دست می‌رود) |
| راه‌حل | deploy قبلی | expand-contract + backup |

**قانون طلایی:** هرگز به rollback دیتابیس تکیه نکنید — schema را backward compatible نگه دارید.

## مبحث ۲ — expand-contract pattern

برای تغییر schema بدون downtime:

```
Step 1 (deploy 1): ADD column جدید (nullable)
Step 2 (deploy 2): app هم قدیمی هم جدید می‌فهمد → deploy app جدید
Step 3 (deploy 3): migrate data به column جدید
Step 4 (deploy 4): app فقط column جدید استفاده می‌کند
Step 5 (deploy 5): DROP column قدیمی
```

در هر مرحله rollback امن است چون schema backward compatible است.

## مبحث ۳ — rollback types در app

| روش | speed | نیازمند |
|---|---|---|
| symlink switch | فوری | release dirs (session-30/44) |
| docker image tag | سریع | image قبلی در registry |
| k8s rollout undo | سریع | deployment history |
| database restore | کند | backup + downtime |

## مبحث ۴ — pipeline rollback

```yaml
# GitHub Actions — manual rollback workflow
on:
  workflow_dispatch:
    inputs:
      version: {type: string, required: true}
jobs:
  rollback:
    runs-on: ubuntu-latest
    environment: production
    steps:
      - run: |
          ssh deploy@vps "cd /srv/app && \
            ln -sfn releases/${{ inputs.version }} current.new && \
            mv -T current.new current && \
            sudo systemctl restart app"
      - run: bash health-check.sh https://app.example.com/health
```

## مبحث ۵ — پیاده‌سازی

`src/expand-contract.py` — simulator که ۵ مرحلهٔ migration را نشان می‌دهد.
`src/rollback-strategies.md` — جدول تصمیم‌گیری.
`src/safe-migration.sql` — مثال expand-contract SQL.
`src/test_expand_contract.py` — tests.

## مبحث ۶ — چک‌لیست rollback-ready

- [ ] هر release یک directory/image جدا
- [ ] health check بعد هر deploy
- [ ] DB schema backward compatible
- [ ] backup قبل از migrationهای بزرگ
- [ ] rollback command تست‌شده (نه فقط theory)
- [ ] alerting روی error rate — rollback trigger

## کد
- expand-contract simulator + SQL example + docs

## چه چیزهایی خراب می‌شود
| مشکل | علت | راه‌حل |
|---|---|---|
| rollback code ولی DB ناسازگار | schema destructive | expand-contract |
| data loss | DROP column زود | staged migration |
| rollback هم fail | release خراب | health check قبل switch |
| downtime در rollback | restart طولانی | zero-downtime strategy |
| «فکر می‌کردم تست کردم» | rollback untested | rollback را در staging تست کنید |

## بهترین Practices
- [ ] هرگز destructive migration مستقیم روی prod
- [ ] backup قبل از هر migration بزرگ
- [ ] rollback path را doc و test کنید
- [ ] monitoring error rate برای auto-rollback trigger
- [ ] DB schema همیشه backward compatible در retraction window

## جمع‌بندی

Rollback را از «دکمهٔ قرمز» به یک استراتژی تست‌شده تبدیل کردید — expand-contract کلید DB-safe deploy است.

**جلسهٔ بعدی:** session-49 — Pipeline Security: Least-Privilege Tokens، OIDC، Supply Chain

## لینک‌های مرتبط
- session-44 — rollback.sh
- session-47 — deployment strategies
- session-43 — security scanning
