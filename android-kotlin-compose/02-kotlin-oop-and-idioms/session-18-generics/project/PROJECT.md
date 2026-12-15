# پروژه جلسه ۱۸ — Repository جنریک

## هدف

یک Repository جنریک بسازید که برای هر نوع داده کار کند.

## مراحل

1. `interface Repository<T, ID>` با `find`, `save`, `delete`, `findAll`
2. `InMemoryRepository<T, ID>` — پیاده‌سازی با MutableMap
3. `fun <T> List<T>.toRepository(idSelector: (T) -> ID)` — extension برای تبدیل
4. تست با User و Product

## معیار موفقیت

Repository برای دو نوع مختلف بدون cast کار کند.
