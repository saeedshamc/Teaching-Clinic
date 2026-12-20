# جلسهٔ ۱۴۴ — GitHub Actions CI برای .NET

## اهداف یادگیری
- ساخت workflow برای build/test/publish
- `actions/setup-dotnet` با version pinning
- caching برای NuGet packages
- artifact upload
- secrets در CI

## پیش‌نیازها
- Git و GitHub
- `dotnet build`/`dotnet test`
- Docker session (۱۴۳) برای context

## مدت پیشنهادی: ۷۵ دقیقه

## مبحث ۱ — Pipeline پایه

```yaml
name: .NET CI
on: [push, pull_request]
jobs:
  build-test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-dotnet@v4
        with: { dotnet-version: '10.0.x' }
      - run: dotnet restore
      - run: dotnet build --no-restore -c Release
      - run: dotnet test --no-build -c Release
```

## مبحث ۲ — Caching

`actions/setup-dotnet@v4` به‌صورت خودکار NuGet cache می‌کند. برای speed بیشتر:

```yaml
- uses: actions/cache@v4
  with:
    path: ~/.nuget/packages
    key: nuget-${{ hashFiles('**/*.csproj') }}
    restore-keys: nuget-
```

## مبحث ۳ — Publish و Artifact

```yaml
- name: Publish
  if: github.ref == 'refs/heads/main'
  run: dotnet publish -c Release -o ./publish
- uses: actions/upload-artifact@v4
  with:
    name: app
    path: ./publish
```

Artifact برای download یا deploy step بعدی استفاده می‌شود.

## مبحث ۴ — Secrets در CI

```yaml
- name: Deploy
  env:
    CONNECTION_STRING: ${{ secrets.PROD_CONNECTION_STRING }}
  run: ./deploy.sh
```

در GitHub: `Settings → Secrets → Actions` → `PROD_CONNECTION_STRING`.

## مبحث ۵ — Triggerهای مفید

```yaml
on:
  push: { branches: [main] }
  pull_request: { branches: [main] }
  workflow_dispatch: {}          # manual trigger
  schedule: { cron: '0 2 * * *' } # nightly
```

## مبحث ۶ — Test با Coverage

```yaml
- uses: danielpalme/ReportGenerator-GitHub-Action@v5
  with:
    reports: '**/coverage.cobertura.xml'
    targetdir: 'coveragereport'
    reporttypes: 'MarkdownSummaryGithub'
```

## اشتباهات رایج
- `dotnet-version: latest` → build غیرقابل reproduce
- test را skip کردن در CI
- secrets در log print شدن
- عدم pin کردن action version (`@v4` نه `@main`)

## جمع‌بندی

`project/solution/.github/workflows/ci.yml` یک pipeline کامل با restore/build/test/publish/artifact است.

**جلسهٔ بعدی:** session-145 — Publish و Deploy
