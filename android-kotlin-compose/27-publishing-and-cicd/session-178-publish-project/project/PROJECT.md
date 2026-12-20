# پروژه: Release Candidate Pipeline

یک pipeline کامل بسازید که:
- RC builds به Internal track بروند
- Production releases فقط با tag `v*.*.*` (بدون `-rc`)
- hotfix branch از آخرین production tag بسازد
- CHANGELOG.md با هر release به‌روز شود

## معیار موفقیت
- CI روی tag `v1.0.0-rc1` به internal برود
- CI روی tag `v1.0.0` به production برود
- `RELEASING.md` کامل با rollback plan
