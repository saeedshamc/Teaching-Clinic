# جلسه ۱۱۴ — DataStore

## اهداف یادگیری

- Preferences DataStore را راه‌اندازی کنید.
- `preferencesDataStore` delegate و keys.
- `dataStore.data` با Flow برای reactive reads.
- `dataStore.edit` برای writes.
- Proto DataStore برای complex data.
- DataStore در برابر SharedPreferences.

## پیش‌نیازها

- جلسهٔ ۱۱۳ کامل شده باشد.

## زمان پیشنهادی

۴۵ دقیقه.

---

## بخش ۱ — Dependencies

```kotlin
// libs.versions.toml
datastore = { group = "androidx.datastore", name = "datastore-preferences", version = "1.1.1" }
```

```kotlin
// app/build.gradle.kts
dependencies {
    implementation(libs.datastore)
}
```

---

## بخش ۲ — DataStore Instance

```kotlin
private val Context.dataStore by preferencesDataStore(name = "clinic_prefs")
```

`preferencesDataStore` یک delegate است که DataStore instance را lazy ایجاد می‌کند.

---

## بخش ۳ — Keys

```kotlin
object PrefsKeys {
    val USER_NAME = stringPreferencesKey("user_name")
    val USER_AGE = intPreferencesKey("user_age")
    val IS_VIP = booleanPreferencesKey("is_vip")
    val LAST_LOGIN = longPreferencesKey("last_login")
    val THEME = stringPreferencesKey("theme")
}
```

| Key Type | Kotlin Type |
|---|---|
| `stringPreferencesKey` | `String` |
| `intPreferencesKey` | `Int` |
| `longPreferencesKey` | `Long` |
| `booleanPreferencesKey` | `Boolean` |
| `floatPreferencesKey` | `Float` |
| `doublePreferencesKey` | `Double` |
| `stringSetPreferencesKey` | `Set<String>` |

---

## بخش ۴ — Read با Flow

```kotlin
val settings: Flow<UserSettings> = context.dataStore.data.map { prefs ->
    UserSettings(
        name = prefs[PrefsKeys.USER_NAME] ?: "",
        age = prefs[PrefsKeys.USER_AGE] ?: 0,
        isVip = prefs[PrefsKeys.IS_VIP] ?: false,
        theme = prefs[PrefsKeys.THEME] ?: "light"
    )
}
```

### One-time Read

```kotlin
suspend fun getSettingsOnce(): UserSettings {
    return settings.first()
}
```

---

## بخش ۵ — Write با edit

```kotlin
suspend fun updateName(name: String) {
    context.dataStore.edit { prefs ->
        prefs[PrefsKeys.USER_NAME] = name
    }
}

suspend fun updateVipStatus(isVip: Boolean) {
    context.dataStore.edit { prefs ->
        prefs[PrefsKeys.IS_VIP] = isVip
    }
}
```

---

## بخش ۶ — Proto DataStore

برای complex data structures، Proto DataStore بهتر است:

```kotlin
// user.proto
data UserSettings {
    string name = 1;
    int32 age = 2;
    bool is_vip = 3;
}
```

```kotlin
val Context.userDataStore by dataStore(
    fileName = "user.pb",
    serializer = UserSettingsSerializer
)
```

---

## بخش ۷ — DataStore در برابر SharedPreferences

| ویژگی | SharedPreferences | DataStore |
|---|---|---|
| Thread-safe | ❌ | ✅ |
| Async | ❌ (commit/apply) | ✅ (suspend) |
| Flow | ❌ | ✅ |
| Type-safe | ❌ | ✅ (Proto) |
| Migration | ✅ | ❌ |

---

## بخش ۸ — Common Mistakes

| اشتباه | درست |
|---|---|
| forget `preferencesDataStore` | delegate را تعریف کنید |
| `dataStore.data` در main thread | `collect` در coroutine |
| forget `edit` برای writes | `dataStore.edit { }` |
| SharedPreferences + DataStore | فقط DataStore استفاده کنید |
| Proto بدون serializer | `Serializer` را پیاده کنید |

---

## جمع‌بندی

در این جلسه Preferences DataStore، keys، Flow reads و Proto DataStore را یاد گرفتید.

**جلسهٔ بعد:** `16-local-data/session-115-files-secure-storage/` — فایل و Secure Storage
