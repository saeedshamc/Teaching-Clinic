# راه‌حل تمرین‌های جلسهٔ ۱۷۶

## آسان
```yaml
- name: Detekt
  run: ./gradlew detekt
```
```yaml
on:
  push: { branches: [main, develop] }
  pull_request: { branches: [main, develop] }
```

## متوسط
```yaml
strategy:
  matrix:
    variant: [freeDebug, paidDebug]
steps:
  - run: ./gradlew assemble${{ matrix.variant }}
```
```yaml
- uses: actions/upload-artifact@v4
  if: always()
  with:
    name: test-reports
    path: app/build/reports/tests/
```

## سخت
```yaml
- uses: r0adkll/upload-google-play@v1
  with:
    serviceAccountJsonPlainText: ${{ secrets.PLAY_SERVICE_ACCOUNT_JSON }}
    packageName: com.example.clinic
    releaseFiles: app/build/outputs/bundle/release/app-release.aab
    track: internal
    status: draft
```
Nightly: `schedule: cron: '0 2 * * *'` + `versionCode = $(date +%s)`.
