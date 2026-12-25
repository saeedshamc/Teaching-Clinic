# جلسهٔ ۳۱ — CI/CD Concepts

## اهداف یادگیری
- تفاوت CI، Continuous Delivery و Continuous Deployment
- آناتومی یک pipeline: stageها و goal هر کدام
- چرا automation مهم است و feedback loop چقدر باید سریع باشد
-artiفکت چیست و چرا build را از deploy جدا می‌کنیم

## پیش‌نیازها
- session-30 (bash deploy)، session-25/26 (nginx)

## مدت پیشنهادی: ۶۰ دقیقه

## مبحث ۱ — سه مفهوم که اغلب قاطی می‌شوند

| | Continuous Integration | Continuous Delivery | Continuous Deployment |
|---|---|---|---|
| چه می‌کند | هر push → build+test | artifact آمادهٔ deploy | auto-deploy به prod |
| deploy خودکار؟ | نه | نه (manual trigger) | بله |
| ریسک | کم | کم | متوسط |

قاعدهٔ سرانگشتی: اول CI را درست کنید، بعد Delivery، آخر Deployment.

## مبحث ۲ — Pipeline anatomy

```
commit/push
  → checkout
  → lint          (ثانیه‌ها — سریع‌ترین feedback)
  → unit test     (دقیقه‌ها)
  → build         (artifact می‌سازد)
  → security scan (SAST/dependency — جلسه‌های بعدی)
  → package       (docker image / tar / zip)
  → deploy        (CD)
  → smoke test    (verify روی محیط واقعی)
```

هر stage باید **idempotent** و **قابل تکرار** باشد — هر push همان نتیجه را بدهد.

## مبحث ۳ — چرا stageها را جدا می‌کنیم؟

- **fail-fast**: lint قبل از test — اگر syntax غلط است ۳۰ ثانیه پیدا می‌شود نه ۱۰ دقیقه
- **artifact**: build یک‌بار انجام می‌شود، همان binary به همهٔ محیط‌ها می‌رود — « روی سیستم من کار می‌کرد» را حذف می‌کند
- **reusability**: هر stage را می‌توان جدا locally شبیه‌سازی کرد

## مبحث ۴ — پیاده‌سازی: mini-ci.sh

`src/mini-ci.sh` همان pipeline را روی یک Node app کوچک اجرا می‌کند:

```bash
./mini-ci.sh
# === lint ===    → node --check
# === test ===    → node test.js
# === build ===   → dist/ + package.json
# === package === → mini-app.tar.gz
```

نکته: این **همان stageهایی است که در GitHub Actions (جلسهٔ بعد) به yaml تبدیل می‌شود** — فقط runner عوض می‌شود.

## مبحث ۵ — SLIs برای pipeline

- **Feedback time**: push → نتیجه. هدف < ۱۵ دقیقه برای PR
- **Deploy frequency**: چند بار در روز deploy می‌کنید
- **Change failure rate**: چند درصد deployها rollback می‌شوند
- **MTTR**: mean time to restore

این چهار تا همان «four keys» از Accelerate هستند.

## مبحث ۶ — anti-patterns

- ❌ pipeline فقط روی branch اصلی — PR هم باید CI بگیرد
- ❌ test flaky (گاهی pass گاهی fail) — سریع اعتماد را از بین می‌برد
- ❌ secrets در کد — در GitHub Actions از secrets store استفاده می‌شود
- ❌ deploy دستی بدون pipeline — undocumented و unrepeatable
- ❌ monolithic pipeline بدون caching — ۴۵ دقیقه طول می‌کشد

## کد
- `src/mini-ci.sh` — شبیه‌سازی pipeline (verified ✅)
- `src/app/` — Node app نمونه (server.js + test.js + package.json)
- `src/pipeline-diagram.md` — نقشهٔ stageها

## چه چیزهایی خراب می‌شود
| مشکل | علت | راه‌حل |
|---|---|---|
| pipeline همیشه fail | flaky test یا environment diff | runner image pin کنید |
| build لوکال OK ولی CI fail | node version فرق دارد | `.nvmrc` / version file |
| artifact بزرگ | همه‌چیز را package می‌کنید | فقط dist/ نه node_modules |
| secrets leak در log | echo توکن | `::add-mask::` در Actions |

## بهترین Practices checklist
- [ ] هر push → lint+test خودکار
- [ ] build artifact یک‌بار، deploy همان artifact
- [ ] stageها < ۱۵ دقیقه total
- [ ] flaky test = incident
- [ ] secrets هرگز در repo

## جمع‌بندی

CI/CD فقط «run tests on push» نیست — یک سیستم feedback است. در جلسات بعدی همین stageها را در GitHub Actions و GitLab CI پیاده می‌کنیم.

**جلسهٔ بعدی:** session-32 — Git Branching و Trunk-Based Development

## لینک‌های مرتبط
- session-30 — bash deploy که pipeline خودکارش می‌کنیم
- `dotnet/19-devops-cloud` — pipelineهای .NET
- `android-kotlin-compose/27-publishing` — GitHub Actions برای Android
