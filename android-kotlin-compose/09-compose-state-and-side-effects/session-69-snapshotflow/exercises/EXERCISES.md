# تمرین‌های جلسه ۶۹ — snapshotFlow

## آسان

1. **flow**: `snapshotFlow { searchQuery }` بسازید.
2. **debounce**: `.debounce(500)` اضافه کنید.
3. **collect**: `collectLatest` را استفاده کنید.

## متوسط

4. **filter**: `.filter { it.isNotBlank() }` اضافه کنید.
5. **distinct**: `.distinctUntilChanged()` اضافه کنید.

## سخت

6. **combine**: چند snapshotFlow را combine کنید.
7. **search**: یک search با debounce پیاده کنید.
