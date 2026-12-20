# جلسهٔ ۱۷۵ — Release Tracks و Versioning

## اهداف یادگیری
- استراتژی rollout: staged rollout، tracks مختلف
- `versionCode` و `versionName` — قواعد و best practice
- staged rollout درصدی و rollback
- semantic versioning برای اپ موبایل

## پیش‌نیازها
- جلسهٔ ۱۷۴ (AAB و Play Console)

## مدت پیشنهادی: ۷۵ دقیقه

## مبحث ۱ — versionCode و versionName

```kotlin
defaultConfig {
    versionCode = 42        // عدد صحیح — فقط برای Play، هر release باید بزرگ‌تر باشد
    versionName = "2.3.1"   // رشته — برای کاربر، هر فرمتی آزاد است
}
```

| فیلد | قانون | مثال |
|---|---|---|
| `versionCode` | int، هر upload جدید باید > قبلی | ۱، ۲، ۳... |
| `versionName` | string، semantic یا هر الگو | "1.2.3" یا "2024.12.1" |

**هرگز versionCode را دوباره استفاده نکنید** — Play آن را برای همیشه به آن artifact گره می‌زند.

## مبحث ۲ — Staged Rollout

به‌جای release به ۱۰۰٪ کاربران:

```text
روز ۱: ۱٪ کاربران → crash-free rate چک
روز ۳: ۱۰٪
روز ۷: ۵۰٪
روز ۱۰: ۱۰۰٪
```

در Play Console: `Release → Production → Staged rollout → percentage`.

مزیت: اگر crash rate بالا رفت، قبل از رسیدن به همه rollback می‌کنید.

## مبحث ۳ — Tracks

| Track | مخاطب | use case |
|---|---|---|
| Internal | حداکثر ۱۰۰ tester | QA روزمره، smoke test |
| Closed | invite-only | beta کاربران selected |
| Open | عمومی | public beta |
| Production | همه | stable |

هر track می‌تواند versionCode متفاوت داشته باشد — مثلاً Production روی ۴۲ و Internal روی ۴۳.

## مبحث ۴ — Rollback

- ** halted rollout**: staged rollout را متوقف کنید — کاربران جدید نسخهٔ جدید را نمی‌گیرند ولی کسانی که گرفتند می‌مانند
- ** rollback به نسخهٔ قبلی**: در Production یک release جدید با همان کد نسخهٔ قدیمی+versionCode جدید — Play آن را به‌عنوان update عرضه می‌کند
- برای crash بحرانی: `Play Console → Release → Halt rollout` + hotfix فوری

## مبحث ۵ — Semantic Versioning برای موبایل

```
MAJOR.MINOR.PATCH
2.3.1 → 2.4.0 (feature جدید) → 3.0.0 (breaking change)
```

- **MAJOR**: تغییر incompatible (drop support، API schema جدید)
- **MINOR**: feature جدید backward-compatible
- **PATCH**: bug fix

`versionName` را با این الگو نگه دارید تا changelog خوانا باشد.

## مبحث ۶ — versionCode خودکار

```kotlin
// option 1: git commit count
defaultConfig { versionCode = 1000 + gitCommitCount }
// option 2: timestamp
defaultConfig { versionCode = (System.currentTimeMillis() / 1000).toInt() }
// option 3: CI pipeline number
versionCode = System.getenv("CI_PIPELINE_IID")?.toInt() ?: 1
```

## اشتباهات رایج
- versionCode تکراری → upload fail
- versionName بدون معنا ("final2")
- release مستقیم به Production بدون staged
- فراموش کردن release notes

## جمع‌بندی

Versioning درست = versionCode یکتا و افزایشی + versionName معنادار + staged rollout برای ریسک کم.

**جلسهٔ بعدی:** session-176 — GitHub Actions برای Android
