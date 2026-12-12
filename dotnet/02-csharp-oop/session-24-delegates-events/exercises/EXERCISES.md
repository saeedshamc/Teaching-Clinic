# تمرین‌های جلسه ۲۴ — Delegate و Event

## آسان
1. `Func<int,int,int>` برای سه عمل (add/sub/mul) بسازید و در آرایه ذخیره کنید.
2. `Action<string>` برای چند logger (console/file) استفاده کنید.
3. Event ساده `OnDataReceived` بسازید.

## متوسط
4. `Timer` کلاس با event `Tick` بسازید که هر ثانیه اجرا شود (fake با counter).
5. Multicast delegate: چند subscriber روی یک event.

## سخت
6. Event aggregator: `EventBus` مرکزی که publisherها publish و subscriberها subscribe کنند — بدون coupling مستقیم.
