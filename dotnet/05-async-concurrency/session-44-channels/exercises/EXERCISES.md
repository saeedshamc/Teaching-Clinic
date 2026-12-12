# تمرین‌های جلسه ۴۴ — Channels

## آسان
1. `Channel.CreateUnbounded<int>` با producer/consumer ساده.
2. `Complete()` برای سیگنال پایان.
3. `TryWrite`/`TryRead` non-blocking.

## متوسط
4. `BoundedChannelOptions` با `FullMode.Wait` برای backpressure.
5. Pipeline دو مرحله‌ای با دو channel.

## سخت
6. Channel برای work queue: چند worker از یک channel بخوانند — load balancing.
