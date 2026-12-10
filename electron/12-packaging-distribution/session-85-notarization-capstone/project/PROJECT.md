# پروژه — Production Release

یک pipeline کامل release بسازید:
- `electron-builder.yml` با signing + notarization + publish
- `.github/workflows/release.yml` برای CI/CD
- `scripts/release.js` برای post-processing
- `latest.yml` files برای auto-update

برای هر ۳ پلتفرم build بگیرید.

## معیارهای ارزیابی
- [ ] yml کامل برای هر پلتفرم
- [ ] GitHub Actions workflow موجود
- [ ] notarization config شده
- [ ] publish به GitHub Releases
- [ ] latest.yml تولید می‌شود
