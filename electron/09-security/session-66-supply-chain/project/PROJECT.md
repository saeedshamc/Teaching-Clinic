# پروژه — Dependency Firewall

یک سیستم بسازید که:
- قبل از هر `npm install` در CI، همهٔ dependencies را scan کند
- packageهای با postinstall scripts را quarantine کند
- SBOM تولید و archive کند
- گزارش هفتگی از آسیب‌پذیری‌های جدید بدهد

## معیارهای ارزیابی
- [ ] scan قبل از install
- [ ] quarantine mechanism
- [ ] SBOM archive
- [ ] CI integration
