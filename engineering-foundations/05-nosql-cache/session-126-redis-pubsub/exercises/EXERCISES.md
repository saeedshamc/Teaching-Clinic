# تمرین‌ها — جلسهٔ ۱۲۶

## آسان
1. `PubSubBroker` را برای pattern subscriptions تست کنید — `alerts.*`.
2. `StreamProcessor` را برای `XTRIM` (max length) هم اضافه کنید.

## متوسط
3. `StreamProcessor` را برای pending entries list (`XPENDING`) هم پشتیبانی کنید.
4. `PubSubBroker` را برای message history (last N messages) هم اضافه کنید.

## سخت
5. `StreamProcessor` را برای dead letter queue پیاده کنید — failed events بعد از N retries.
6. `EventBus` روی Streams بسازید — typed events با routing.
