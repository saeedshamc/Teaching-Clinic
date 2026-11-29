# پروژهٔ جلسه ۴۷ — Event Sourced Aggregate

## صورت پروژه
یک event-sourced aggregate بسازید:
- `Event` sealed class با subtypes
- `Aggregate` base class که events را نگه دارد
- `UserAggregate` که User events را مدیریت کند
- `EventStore` که events را persist کند (mock)
- `Snapshot` برای state reconstruction
- Pattern matching برای event handling

نمونه:
```
[EventStore] UserCreated(id=1, name=Ali)
[EventStore] UserUpdated(id=1, age=26)
[Snapshot] User(id=1, name=Ali, age=26)
```

## پاسخ
`solution/main.dart`
