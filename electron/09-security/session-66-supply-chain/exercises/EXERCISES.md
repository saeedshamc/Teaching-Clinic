# تمرین‌های جلسه ۶۶

## آسان
1. `audit.js` را طوری تغییر دهید که فقط critical vulnerabilities را report کند.
2. یک `npm-shrinkwrap.json` بسازید و تفاوتش با package-lock را توضیح دهید.

## متوسط
3. یک GitHub Actions workflow بنویسید که `npm audit` و `check-deps.js` را در CI اجرا کند.
4. `check-deps.js` را گسترش دهید که license های problematic (GPL, AGPL) را flag کند.

## سخت
5. یک integration با Socket.dev یا Snyk API بنویسید که نتایج را در PR comment بگذارد.
6. یک script بنویسید که همهٔ `postinstall` scripts را در node_modules پیدا و محتوایشان را نشان دهد.
