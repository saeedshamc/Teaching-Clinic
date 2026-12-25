# جلسهٔ ۳۴ — GitHub Actions: Matrix، Caching و Artifacts

## اهداف یادگیری
- matrix strategy برای چند ورژن/پلتفرم موازی
- caching dependencies برای سرعت pipeline
- artifacts: upload/download بین jobها و نگه‌داری build output

## پیش‌نیازها
- session-33 (workflows basics)

## مدت پیشنهادی: ۷۰ دقیقه

## مبحث ۱ — Matrix

```yaml
jobs:
  test:
    strategy:
      matrix:
        node: [18, 20, 22]
        os: [ubuntu-latest, windows-latest]
      fail-fast: false
    runs-on: ${{ matrix.os }}
    steps:
      - uses: actions/setup-node@v4
        with: {node-version: ${{ matrix.node }}}
```

- هر ترکیب = یک job جدا (اینجا ۶ job)
- `fail-fast: false` → همه اجرا شوند حتی اگر یکی fail شد
- `${{ matrix.x }}` در هر جا استفاده می‌شود

هشدار: matrix بزرگ = هزینه/زمان — ابعاد را کم نگه دارید.

## مبحث ۲ — Caching

```yaml
- uses: actions/setup-node@v4
  with:
    node-version: 22
    cache: 'npm'          # خودکار cache می‌کند
# یا دستی:
- uses: actions/cache@v4
  with:
    path: ~/.npm
    key: npm-${{ hashFiles('package-lock.json') }}
```

- key باید deterministic باشد → `hashFiles()` از lock file
- cache restore فقط در همان branch family کار می‌کند
- cache را برای dependency-heavy builds حتماً استفاده کنید

## مبحث ۳ — Artifacts

```yaml
jobs:
  build:
    steps:
      - run: npm run build
      - uses: actions/upload-artifact@v4
        with:
          name: dist-${{ github.sha }}
          path: dist/
          retention-days: 7
  deploy:
    needs: build
    steps:
      - uses: actions/download-artifact@v4
        with: {name: dist-${{ github.sha }}}
      - run: ./deploy.sh dist/
```

- artifact = فایل بین jobها (jobها VM جدا دارند)
- نام unique با SHA — از overwrite جلوگیری
- retention برای disk quota

## مبحث ۴ — پیاده‌سازی و verify

`src/ci-matrix.yml` — workflow با matrix + cache + artifact.
`src/validate_workflow.py` از session-33 را reuse می‌کنیم و روی فایل اجرا می‌کنیم.
`src/dep-check.py` — بررسی می‌کند cache key درست استفاده شده.

## کد
- `src/ci-matrix.yml`
- `src/validate_workflow.py` + `test_validate.py`
- `src/app/` — اپ نمونه

## چه چیزهایی خراب می‌شود
| مشکل | علت | راه‌حل |
|---|---|---|
| matrix ۱۰۰ job | ابعاد زیاد | ابعاد را محدود کنید، shard کنید |
| cache miss هر بار | key ثابت بدون hash | `hashFiles()` استفاده کنید |
| artifact download ناموفق | نام اشتباه | name را با needs job هماهنگ کنید |
| cache poisoning | PR از branch دیگر | cache scope را محدود کنید |
| artifact quarantine | فایل بزرگ/مشکوک | retention کم + scan |

## بهترین Practices
- [ ] matrix dimensions کوچک و معنادار
- [ ] cache برای npm/pip/docker layers
- [ ] artifact نام unique + retention
- [ ] `fail-fast: false` برای matrix کامل
- [ ] artifact را scan کنید (session-43)

## جمع‌بندی

سه قابلیت اصلی GitHub Actions را پوشش دادید — در جلسه‌های بعدی secrets/environments، reusable/composite و self-hosted.

**جلسهٔ بعدی:** session-35 — Secrets، Environments و Variables

## لینک‌های مرتبط
- session-33 — workflow basics
- `android-kotlin-compose/27-publishing/session-176` — Actions برای Android
