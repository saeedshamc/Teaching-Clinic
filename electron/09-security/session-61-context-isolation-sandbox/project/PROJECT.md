# پروژه — Secure Shell

یک اپ Electron بسازید که terminal-like باشد اما امن:
- فقط دستورات whitelist‌شده (`ls`, `pwd`, `date`, `whoami`)
- هر دستور با spawn + آرگومان ثابت، بدون shell
- خروجی در UI نمایش داده شود
- هیچ `nodeIntegration` یا `contextIsolation: false`

## معیارهای ارزیابی
- [ ] `contextIsolation: true`, `sandbox: true`, `nodeIntegration: false`
- [ ] فقط دستورات whitelist اجرا می‌شوند
- [ ] command injection غیرممکن (بدون shell)
- [ ] timeout برای هر دستور
