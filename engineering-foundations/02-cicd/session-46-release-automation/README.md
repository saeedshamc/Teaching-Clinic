# جلسهٔ ۴۶ — Release Automation: Semver، Changelog، Tags

## اهداف یادگیری
- semantic versioning (semver) rules
- changelog generation از conventional commits
- automated release workflow
- GitHub Releases / GitLab Releases

## پیش‌نیازها
- session-32 (conventional commits)، 41 (docker tags)

## مدت پیشنهادی: ۷۰ دقیقه

## مبحث ۱ — Semver

```
MAJOR.MINOR.PATCH
  │     │     └─ fix (backward compatible)
  │     └─────── feat (backward compatible)
  └───────────── breaking change
```

Conventional commits → semver mapping:
- `feat:` → MINOR bump
- `fix:` → PATCH bump
- `feat!:` یا `BREAKING CHANGE:` → MAJOR bump
- `chore:`/`docs:`/`ci:` → no release (یا PATCH اگر publish می‌شود)

## مبحث ۲ — changelog از commits

```bash
git log --oneline v1.0.0..HEAD
# feat(auth): add login
# fix(api): handle null
# chore(deps): bump nginx
```

هر type را گروه‌بندی کنید:

```markdown
## [1.1.0] - 2026-12-26
### Added
- feat(auth): add login (#12)
### Fixed
- fix(api): handle null user (#15)
```

## مبحث ۳ — release.sh (پیاده‌سازی واقعی)

`src/release.sh` — اسکریپت که:
1. آخرین tag را می‌خواند
2. commitهای بعد آن را parse می‌کند
3. bump type را تشخیص می‌دهد (major/minor/patch)
4. changelog.md را update می‌کند
5. tag و (اختیاری) commit release می‌سازد

این اسکریپت را در `src/test_release.sh` با repo تستی verify می‌کنیم.

## مبحث ۴ — GitHub Actions release workflow

```yaml
on:
  push:
    tags: ['v*']
jobs:
  release:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: softprops/action-gh-release@v2
        with:
          generate_release_notes: true
          files: dist/*.tar.gz
```

یا با `release-please` برای auto-changelog:

```yaml
- uses: googleapis/release-please-action@v4
  with: {release-type: node}
```

## مبحث ۵ — best practices

- tag format: `v1.2.3` (با v)
- changelog در repo نگه دارید (`CHANGELOG.md`)
- release notes از conventional commits auto-generate
- pre-release tags برای beta: `v1.3.0-beta.1`
- هرگز tag را rewrite نکنید — tags immutable‌اند

## کد
- `src/release.sh` — semantic release script (tested)
- `src/changelog.py` — changelog generator
- `src/test_release.sh` — end-to-end test در repo موقت
- `src/release.yml` — GitHub Actions workflow

## چه چیزهایی خراب می‌شود
| مشکل | علت | راه‌حل |
|---|---|---|
| version اشتباه bump | parse commit غلط | conventional commits strict |
| changelog ناقص | merge commitها | squash merge برای featureها |
| tag تکراری | version collision | check existing tags قبل از bump |
| release بدون artifact | build جدا | artifact را به release وصل کنید |
| pre-release در prod | tag اشتباه | environment protection |

## بهترین Practices
- [ ] conventional commits اجباری (commitlint)
- [ ] `release.sh` یا release-please برای automation
- [ ] CHANGELOG.md در repo
- [ ] GitHub/GitLab Release با notes
- [ ] artifacts (باینری/docker image) به release وصل

## جمع‌بندی

Release automation کامل ساختید — از commit تا tag تا changelog.

**جلسهٔ بعدی:** session-47 — Deployment Strategies: Rolling، Blue-Green، Canary

## لینک‌های مرتبط
- session-32 — conventional commits
- session-41 — docker image tagging
