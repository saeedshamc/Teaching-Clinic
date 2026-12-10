# جلسه ۸۸ — GitHub Actions CI برای Electron

## اهداف یادگیری
- GitHub Actions برای Electron builds
- Matrix builds برای چند پلتفرم
- Caching برای npm و electron-builder
- Release automation با tags
- Artifacts و releases

## پیش‌نیازها
- جلسه ۸۵: packaging و release pipeline
- آشنایی با Git و GitHub

## مدت زمان پیشنهادی
۴۵ دقیقه

## GitHub Actions چیست؟

CI/CD سرویس GitHub — workflow های YAML در `.github/workflows/` برای  کردن build, test, deploy.

## ساختار Workflow

```yaml
name: Build and Release

on:
  push:
    tags: ['v*']
  pull_request:
    branches: [main]

jobs:
  build:
    strategy:
      matrix:
        os: [windows-latest, macos-latest, ubuntu-latest]
    runs-on: ${{ matrix.os }}
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version: 20
          cache: npm
      - run: npm ci
      - run: npm test || true
      - run: npx electron-builder --publish never
      - uses: actions/upload-artifact@v4
        with:
          name: dist-${{ matrix.os }}
          path: dist/
```

## Matrix Builds

- هر OS در runner جداگانه build می‌شود
- artifacts جداگانه برای هر OS
- merge در release job

## Caching

```yaml
- uses: actions/setup-node@v4
  with:
    node-version: 20
    cache: npm  # cache npm dependencies

# یا برای electron-builder cache:
- uses: actions/cache@v4
  with:
    path: |
      ~/.cache/electron
      ~/.cache/electron-builder
    key: ${{ runner.os }}-electron-${{ hashFiles('**/package-lock.json') }}
```

## Release Job

```yaml
  release:
    needs: build
    runs-on: ubuntu-latest
    steps:
      - uses: actions/download-artifact@v4
        with:
          path: dist
          pattern: dist-*
          merge-multiple: true
      - name: Publish to GitHub Releases
        uses: softprops/action-gh-release@v2
        with:
          files: dist/*
```

## کد جلسه
`src/` — پروژه با:
- `.github/workflows/build.yml` — build برای PR
- `.github/workflows/release.yml` — release برای tags
- `electron-builder.yml` — publish config
- `package.json` — scripts

## نکات
- `npm ci` به‌جای `npm install` در CI ( reproducible )
- `cache: npm` برای speed
- `electron-builder` cache برای downloaded binaries
- Secrets برای signing certificates
- `fail-fast: false` در matrix برای ادامهٔ build حتی اگر یکی fail شود

## جمع‌بندی
- GitHub Actions = automated builds برای هر OS
- Matrix strategy برای parallel builds
- Caching برای speed
- Tags trigger releases
- جلسه بعد: multi-OS builds عمیق
