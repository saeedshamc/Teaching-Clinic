# راه‌حل تمرین‌های جلسهٔ ۱۴۴

## آسان
```yaml
- name: Format check
  run: dotnet format --verify-no-changes
```

## متوسط
```yaml
strategy:
  matrix:
    dotnet: ['8.0.x', '10.0.x']
steps:
  - uses: actions/setup-dotnet@v4
    with: { dotnet-version: ${{ matrix.dotnet }} }
```

## سخت
```yaml
on:
  push:
    tags: ['v*']
jobs:
  release:
    steps:
      - run: dotnet publish -c Release -o ./publish
      - uses: softprops/action-gh-release@v2
        with:
          files: ./publish/app.zip
```
