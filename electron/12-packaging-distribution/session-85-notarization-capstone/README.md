# جلسه ۸۵ — Notarization و Capstone: Production Release

## اهداف یادگیری
- macOS Notarization چیست و چرا لازم است
- `notarytool` و `xcrun notarytool`
- Stapling ticket
- Capstone: complete production release pipeline

## پیش‌نیازها
- جلسه ۸۴: Code Signing
- جلسه‌های ۷۸-۸۳: packaging

## مدت زمان پیشنهادی
۶۰ دقیقه

## macOS Notarization

وقتی اپ را sign می‌کنید، Gatekeeper هنوز آن را block می‌کند مگر اینکه notarize شده باشد.

### مراحل

```bash
# ۱. sign کنید (با hardenedRuntime + entitlements)
codesign --deep --force --options runtime --sign "Developer ID" app.app

# ۲. create ZIP برای submission
zip -r app.zip app.app

# ۳. submit to Apple notarization service
xcrun notarytool submit app.zip \
  --apple-id "your@apple.id" \
  --password "app-specific-password" \
  --team-id "TEAMID" \
  --wait

# ۴. staple ticket به app
xcrun stapler staple app.app
```

### در electron-builder

```yaml
mac:
  notarize: true
  # یا با env vars:
  # APPLE_ID, APPLE_APP_SPECIFIC_PASSWORD, APPLE_TEAM_ID
```

## Stapling

- Ticket را به app staple می‌کند تا offline هم کار کند
- `xcrun stapler staple MyApp.app`
- `xcrun stapler validate MyApp.app`

## Capstone: Production Release Pipeline

یک pipeline کامل بسازید که:
1. `npm run build` — renderer build
2. `electron-builder` — packaging برای هر ۳ پلتفرم
3. Code signing خودکار (در CI)
4. Notarization برای مک
5. Publish به GitHub Releases
6. `latest.yml` / `latest-mac.yml` برای auto-update

```yaml
# electron-builder.yml
publish:
  provider: github
  owner: yourorg
  repo: yourapp
  releaseType: release
```

## GitHub Actions Example

```yaml
name: Release
on:
  push:
    tags: ['v*']

jobs:
  build:
    strategy:
      matrix:
        os: [windows-latest, macos-latest, ubuntu-latest]
    runs-on: ${{ matrix.os }}
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with: { node-version: 20 }
      - run: npm ci
      - run: npm run build
      - name: Build & Publish
        env:
          GH_TOKEN: ${{ secrets.GITHUB_TOKEN }}
          CSC_LINK: ${{ secrets.MAC_CERT }}
          CSC_KEY_PASSWORD: ${{ secrets.MAC_CERT_PASSWORD }}
          APPLE_ID: ${{ secrets.APPLE_ID }}
          APPLE_APP_SPECIFIC_PASSWORD: ${{ secrets.APPLE_PASSWORD }}
          APPLE_TEAM_ID: ${{ secrets.APPLE_TEAM_ID }}
          WIN_CSC_LINK: ${{ secrets.WIN_CERT }}
          WIN_CSC_KEY_PASSWORD: ${{ secrets.WIN_CERT_PASSWORD }}
        run: npx electron-builder --publish always
```

## کد جلسه
`src/` — پروژه کامل با:
- `electron-builder.yml` production-ready
- `.github/workflows/release.yml`
- `scripts/release.js` — release automation
- `scripts/notarize.js` — manual notarization helper

## جمع‌بندی
- Notarization = Apple approval برای Gatekeeper
- Stapling = offline verification
- CI/CD = automated releases برای هر پلتفرم
- این capstone فاز ۸ را کامل می‌کند
- فاز بعدی: آپدیت خودکار و Legacy (جلسات ۸۶–۹۴)
