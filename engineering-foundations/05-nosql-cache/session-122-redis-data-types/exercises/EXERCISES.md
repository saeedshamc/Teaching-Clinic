# تمرین‌ها — جلسهٔ ۱۲۲

## آسان
1. `hash_demo` را برای nested hash تست کنید — `user:1:address` → {city, zip}.
2. `list_demo` را برای blocking pop (`BLPOP` با timeout) هم اضافه کنید.

## متوسط
3. `zset_demo` را برای range queries تست کنید — `ZRANGEBYSCORE` بین 100-200.
4. `set_demo` را برای `SPOP` (random member) و `SRANDMEMBER` هم اضافه کنید.

## سخت
5. `stream_demo` را برای consumer groups تست کنید — `XGROUP CREATE` + `XREADGROUP`.
6. `GeoSpatial` demo اضافه کنید — `GEOADD` + `GEORADIUS`.
