# جلسهٔ ۴۷ — Deployment Strategies: Rolling، Blue-Green، Canary

## اهداف یادگیری
- سه استراتژی اصلی deploy
- مزایا/معایب و چه زمانی کدام
- پیاده‌سازی با traffic split
- health-aware deploy

## پیش‌نیازها
- session-44 (VPS deploy)، 45 (containers)

## مدت پیشنهادی: ۷۵ دقیقه

## مبحث ۱ — سه استراتژی

### Rolling
```
old v1: [A A A]
new v2: [A A A] → [A A B] → [A B B] → [B B B]
```
- نسخه‌ها یکی‌یکی جایگزین می‌شوند
- ✅ ساده، resource-efficient
- ❌ در طول deploy دو نسخه همزمان → incompatible changes مشکل‌ساز

### Blue-Green
```
blue (live v1) → green (new v2) → switch traffic → blue off
```
- دو محیط کامل، switch لحظه‌ای
- ✅ rollback فوری (فقط switch برگردد)
- ❌ دو برابر resource

### Canary
```
5% traffic → v2
  → monitor
  → 25% → 50% → 100%
```
- rollout تدریجی با metric-based decisions
- ✅ ریسک کم — مشکل زود کشف می‌شود
- ❌ complex، نیازمند monitoring قوی

## مبحث ۲ — کدام را انتخاب کنید؟

| | Rolling | Blue-Green | Canary |
|---|---|---|---|
| complexity | کم | متوسط | زیاد |
| downtime | ندارد* | ندارد | ندارد |
| rollback speed | متوسط | فوری | تدریجی |
| resource | ۱x | ۲x | ۱x+canary |
| best for | بیشتر apps | critical apps | high-traffic |

*اگر health checks درست باشند

## مبحث ۳ — پیاده‌سازی: deploy simulator

`src/deploy-strategies.py` — simulator که سه استراتژی را روی یک "server" شبیه‌سازی می‌کند:
- rolling: one-by-one replace
- blue-green: full switch
- canary: percentage split
- هر کدام rollback را هم simulate می‌کند

## مبحث ۴ — health-aware rolling

```bash
# هر instance را جدا update و health check کنید
for instance in $INSTANCES; do
  deploy_to $instance
  if ! health_check $instance; then
    echo "instance $instance failed — stopping rollout"
    rollback $instance
    exit 1
  fi
done
```

## مبحث ۵ — database migrations (نکتهٔ مهم)

Deploy strategy و DB migration جدا نیستند:
- **expand-contract**: اول column/table جدید اضافه کنید (backward compatible)، بعد app را deploy کنید، بعد قدیمی را حذف کنید
- هرگز migration‌کننده همزمان با deploy انجام ندهید

## کد
- `src/deploy-strategies.py` + tests — simulator
- `src/rolling-deploy.sh` — script برای rolling روی چند instance
- `src/traffic-split.md` — توضیح canary/blue-green routing

## چه چیزهایی خراب می‌شود
| مشکل | علت | راه‌حل |
|---|---|---|
| rolling با incompatible versions | API/schema change | expand-contract migration |
| blue-green DB مشکل | دو نسخه روی یک DB | DB backward compatible باشد |
| canary metric اشتباه | baseline ناقص | metricها را قبل deploy baseline کنید |
| health check pass ولی app خراب | check سطحی | check واقعی endpoint |
| rollback دیر | detection دیر | monitoring real-time |

## بهترین Practices
- [ ] health check واقعی (نه فقط port open)
- [ ] DB migration backward compatible
- [ ] canary با metric-based auto-rollback
- [ ] blue-green برای critical apps
- [ ] document کنید کدام استراتژی برای کدام سرویس

## جمع‌بندی

سه استراتژی deploy را با simulator تست کردید — انتخاب به complexity و risk بستگی دارد.

**جلسهٔ بعدی:** session-48 — Rollbacks و Database-Safe Rollbacks

## لینک‌های مرتبط
- session-44 — deploy scripts
- session-46 — release automation
