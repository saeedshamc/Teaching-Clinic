# تمرین‌ها — جلسهٔ ۱۶۹

## آسان
1. `StatusCodeAnalyzer` را برای `418 I'm a teapot` و سایر uncommon codes هم اضافه کنید.
2. `RedirectValidator` را برای detect redirect to redirect (chain) هم بهبود دهید.

## متوسط
3. `RedirectMapper` برای generate nginx/apache redirect config از list of redirects بنویسید.
4. `RedirectTester` برای simulate redirect chain با mock responses اضافه کنید.

## سخت
5. `RedirectChainOptimizer` برای optimize chains (A→B→C becomes A→C) بنویسید.
6. `StatusCodeMonitor` برای monitor site و alert روی 4xx/5xx errors اضافه کنید.
