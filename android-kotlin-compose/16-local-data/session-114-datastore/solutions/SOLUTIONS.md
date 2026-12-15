# راه‌حل تمرین‌های جلسه ۱۱۴

## آسان

```kotlin
// build.gradle.kts
implementation(libs.datastore)
```

```kotlin
object PrefsKeys {
    val USER_NAME = stringPreferencesKey("user_name")
    val IS_VIP = booleanPreferencesKey("is_vip")
}
```

## متوسط

```kotlin
class SettingsRepository(private val context: Context) {
    val settings: Flow<UserSettings> = context.dataStore.data.map { prefs ->
        UserSettings(name = prefs[PrefsKeys.USER_NAME] ?: "")
    }

    suspend fun updateName(name: String) {
        context.dataStore.edit { prefs ->
            prefs[PrefsKeys.USER_NAME] = name
        }
    }
}
```

## سخت

```kotlin
// Proto DataStore
val Context.userDataStore by dataStore(
    fileName = "user.pb",
    serializer = UserSerializer
)
```
