# تمرین‌ها — جلسهٔ ۹۷

## آسان
1. `VersionRegistry` را برای ۴ versions با different features بسازید.
2. `negotiate_version` را برای custom header `X-API-Version` هم extend کنید.

## متوسط
3. `migration_path` را برای multi-hop (v1→v4) با cumulative changes تست کنید.
4. Deprecation headers را با `Link` header برای migration guide کامل کنید.

## سخت
5. `VersionRegistry` را با feature flags ترکیب کنید — `features: {"pagination": "cursor"}`.
6. یک version sunset calculator بنویسید — چند روز تا removal؟
