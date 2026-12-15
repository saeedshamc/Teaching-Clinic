# راه‌حل تمرین‌های جلسه ۴۴

## آسان

```xml
<activity android:name=".DetailActivity" android:launchMode="singleTop" />
```

```kotlin
intent.addFlags(Intent.FLAG_ACTIVITY_CLEAR_TOP)
```

```xml
<activity android:name=".SettingsActivity" android:taskAffinity="com.example.settings" />
```

## متوسط

- چند Activity با standard launchMode → stack می‌سازد
- `allowTaskReparenting="true"` → Activity به task جدید منتقل می‌شود

## سخت

```bash
adb shell dumpsys activity lru
```

- Recents: `adb shell am stack list`
