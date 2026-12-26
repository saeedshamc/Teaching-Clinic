# تمرین‌ها — جلسهٔ ۱۱۴

## آسان
1. `recommend_protocol` را برای edge cases تست کنید — "file upload api"، "webhook receiver".
2. `APIGateway` را برای path-based routing با regex extend کنید.

## متوسط
3. `MetricsCollector` را برای histogram buckets پیاده کنید — p50/p90/p99.
4. `SSEBroadcaster` را با per-client filtering extend کنید — client فقط event های خاص.

## سخت
5. `SimpleGraphQL` را با mutations و subscriptions extend کنید.
6. `APIGateway` را با circuit breaker pattern ترکیب کنید — fail fast روی downstream errors.
