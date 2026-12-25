# جلسهٔ ۳۲ — Git Branching و Trunk-Based Development

## اهداف یادگیری
- استراتژی‌های branching: Git Flow، GitHub Flow، trunk-based
- مزایا/معایب هر کدام در CI/CD
- Conventional Commits برای automation
- feature flags به‌عنوان جایگزین long-lived branches

## پیش‌نیازها
- session-31 (CI/CD concepts)

## مدت پیشنهادی: ۶۰ دقیقه

## مبحث ۱ — چرا branching مهم است برای CI/CD

هر branching strategy یک **contract** با pipeline است:

- branch اصلی = همیشه deployable → CI باید روی همهٔ branchها اجرا شود
- PR = نقطهٔ review + gate
- merge = trigger برای deploy

## مبحث ۲ — سه استراتژی اصلی

### Git Flow (قدیمی — برای release-based)
```
main ── release ── hotfix
  └── develop ── feature/*
```
- ✅ کنترل release دقیق
- ❌ mergeهای طولانی، integration pain، CI پیچیده
- امروزه فقط برای software با release cycle طولانی مناسب است

### GitHub Flow (محبوب — برای web apps)
```
main ── feature/x ──PR──▶ main ──▶ auto-deploy
```
- main همیشه deployable
- هر feature در branch کوتاه‌عمر
- deploy = merge به main
- ✅ ساده، CI یکسان برای همه

### Trunk-Based Development (مدرن‌ترین)
```
main ── feature/x (چند ساعت-روز) ──▶ main
```
- همه روی main یا branchهای خیلی کوتاه
- feature flags برای کار ناتمام
- ✅ بیشترین automation، کمترین merge conflict
- نیازمند تست قوی و feature flags

## مبحث ۳ — Conventional Commits

```
feat(scope): add login endpoint
fix(api): handle null user
chore(deps): bump nginx to 1.27
feat!(auth)!: breaking change in token format
```

- `feat`/`fix` → semantic version bump خودکار
- `!` → major version
- scope = module name
- در CI/CD برای changelog و release automation استفاده می‌شود (جلسات بعدی)

## مبحث ۴ — پیاده‌سازی: branch simulator

`src/branch-flow.sh` — یک repo تستی می‌سازد و GitHub Flow را شبیه‌سازی می‌کند:

```bash
./branch-flow.sh
# init repo → commit on main → feature branch → PR merge → deploy tag
```

## مبحث ۵ — branch protection rules (GitHub)

- require PR + ۱ approve
- require status checks (CI pass)
- require linear history (rebase merge)
- block force push به main

این rules همان چیزی است که trunk-based را امن می‌کند.

## مبحث ۶ — feature flags

به‌جای branch طولانی:

```python
if feature_enabled('new_checkout'):
    return new_checkout()
return old_checkout()
```

- flag در config/db، نه در کد
- flagهای قدیمی را حذف کنید — tech debt

## کد
- `src/branch-flow.sh` — simulator قابل اجرا (verified)
- `src/conventional-commits.md` — cheat sheet

## چه چیزهایی خراب می‌شود
| مشکل | علت | راه‌حل |
|---|---|---|
| merge conflict آخر sprint | branchهای طولانی | branchهای < ۲ روز |
| main قرمز | merge بدون CI | branch protection require checks |
| «یادمه این flag بود» | flagهای فراموش‌شده | flag inventory + expiry |
| conventional commit نشکسته | freestyle messages | commitlint در CI |

## بهترین Practices checklist
- [ ] main همیشه green
- [ ] branchهای کوتاه‌عمر (< ۲ روز)
- [ ] PR کوچک و focused
- [ ] conventional commits از روز اول
- [ ] feature flags برای ریسک‌پذیرترین تغییرات

## جمع‌بندی

برای بیشتر پروژه‌های این دوره **GitHub Flow** یا **trunk-based** را انتخاب کنید — Git Flow فقط وقتی release cycle طولانی دارید.

**جلسهٔ بعدی:** session-33 — GitHub Actions: Workflows Basics

## لینک‌های مرتبط
- `android-kotlin-compose/27-publishing` — CI برای Android
- session-31 — pipeline که روی branchها اجرا می‌شود
