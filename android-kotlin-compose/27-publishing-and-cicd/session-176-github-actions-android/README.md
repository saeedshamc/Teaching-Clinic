# جلسهٔ ۱۷۶ — GitHub Actions برای Android

## اهداف یادگیری
- CI/CD pipeline برای پروژهٔ Android
- `actions/setup-java` و `gradle/actions/setup-gradle`
- caching برای سرعت build
- secrets برای keystore و credentialها
- artifact upload و release automation

## پیش‌نیازها
- Git و GitHub
- Gradle build (فاز ۱۴)
- Signing (جلسهٔ ۱۷۳)

## مدت پیشنهادی: ۹۰ دقیقه

## مبحث ۱ — چرا CI برای Android؟

بدون CI:
- هر developer باید build را روی ماشین خودش تست کند
- merge conflict در Gradle files دیر کشف می‌شود
- release دستی = خطای انسانی

با CI:
- هر push/PR → build + test + lint خودکار
- artifact آماده برای download
- release با یک click یا خودکار

## مبحث ۲ — Workflow پایه

```yaml
name: Android CI
on: [push, pull_request]
jobs:
  build:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-java@v4
        with: { distribution: temurin, java-version: '17' }
      - uses: gradle/actions/setup-gradle@v4
      - run: chmod +x gradlew
      - run: ./gradlew assembleDebug testDebugUnitTest lint
```

## مبحث ۳ — caching

`gradle/actions/setup-gradle@v4` به‌صورت خودکار:
- Gradle wrapper را cache می‌کند
- `~/.gradle/caches` را بین runها نگه می‌دارد
- dependency resolution را سریع می‌کند

برای cache دستی dependencyها:
```yaml
- uses: actions/cache@v4
  with:
    path: |
      ~/.gradle/caches
      ~/.gradle/wrapper
    key: gradle-${{ hashFiles('**/*.gradle*', '**/gradle-wrapper.properties') }}
```

## مبحث ۴ — Secrets

```yaml
- name: Decode keystore
  run: echo "${{ secrets.KEYSTORE_BASE64 }}" | base64 -d > app/release.keystore
```

در GitHub: `Settings → Secrets and variables → Actions`:
- `KEYSTORE_BASE64` — keystore به‌صورت base64
- `STORE_PASSWORD`, `KEY_ALIAS`, `KEY_PASSWORD`
- `GOOGLE_SERVICES_JSON` — برای Firebase
- `PLAY_SERVICE_ACCOUNT_JSON` — برای upload خودکار

## مبحث ۵ — Release Automation

```yaml
release:
  needs: build
  if: github.ref == 'refs/heads/main'
  steps:
    - name: Build release bundle
      env:
        STORE_FILE: app/release.keystore
        STORE_PASSWORD: ${{ secrets.STORE_PASSWORD }}
      run: ./gradlew bundleRelease
    - uses: actions/upload-artifact@v4
      with:
        name: release-aab
        path: app/build/outputs/bundle/release/app-release.aab
```

یا با `r0adkll/upload-google-play@v1` برای upload مستقیم به Play.

## مبحث ۶ — Job Matrix برای چند variant

```yaml
strategy:
  matrix:
    variant: [freeDebug, paidDebug]
steps:
  - run: ./gradlew assemble${{ matrix.variant }}
```

## اشتباهات رایج
- عدم `chmod +x gradlew` → permission denied
- commit کردن keystore یا secrets
- build release بدون verify → artifact خراب
- عدم cache → build ۱۰ دقیقه‌ای

## جمع‌بندی

`project/solution/.github/workflows/android.yml` یک CI کامل با build + test + lint + release است.

**جلسهٔ بعدی:** session-177 — Firebase App Distribution
