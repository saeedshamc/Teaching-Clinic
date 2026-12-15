# جلسه ۶۸ — rememberSaveable و derivedStateOf

## اهداف یادگیری

- `rememberSaveable` را برای state بقا استفاده کنید.
- `derivedStateOf` را برای computed values بشناسید.
- `Saver` و custom save/restore را بفهمید.
- State persistence در configuration change و process death را درک کنید.

## پیش‌نیازها

- جلسهٔ ۶۷ کامل شده باشد.

## زمان پیشنهادی

۵۰ دقیقه.

---

## بخش ۱ — rememberSaveable

`rememberSaveable` مثل `remember` است ولی state را در `Bundle` ذخیره می‌کند — بعد از rotation یا process death حفظ می‌شود:

```kotlin
var count by rememberSaveable { mutableIntStateOf(0) }
var name by rememberSaveable { mutableStateOf("Ali") }
var isActive by rememberSaveable { mutableStateOf(true) }
```

### چه typeهایی کار می‌کنند؟

- Primitive types: `Int`, `Long`, `Float`, `Double`, `Boolean`, `String`
- `Parcelable` objects
- `Serializable` objects
- `Bundle`-compatible types

---

## بخش ۲ — rememberSaveable با Custom Types

### @Parcelize

```kotlin
@Parcelize
data class User(val name: String, val age: Int) : Parcelable

var user by rememberSaveable { mutableStateOf(User("Ali", 30)) }
```

### Saver

برای types که Parcelable نیستند:

```kotlin
val UserSaver = Saver<User, Bundle>(
    save = { user ->
        bundleOf("name" to user.name, "age" to user.age)
    },
    restore = { bundle ->
        User(bundle.getString("name")!!, bundle.getInt("age"))
    }
)

var user by rememberSaveable(stateSaver = UserSaver) {
    mutableStateOf(User("Ali", 30))
}
```

---

## بخش ۳ — derivedStateOf

`derivedStateOf` برای computed values که فقط وقتی dependencies تغییر کنند محاسبه شوند:

```kotlin
val count by rememberSaveable { mutableIntStateOf(0) }

val doubled by remember { derivedStateOf { count * 2 } }
val isEven by remember { derivedStateOf { count % 2 == 0 } }
val label by remember { derivedStateOf { if (count > 10) "High" else "Low" } }
```

### بدون derivedStateOf

```kotlin
Text("Doubled: ${count * 2}")  // هر recomposition محاسبه می‌شود
```

### با derivedStateOf

```kotlin
val doubled by remember { derivedStateOf { count * 2 } }
Text("Doubled: $doubled")      // فقط وقتی count تغییر کند
```

---

## بخش ۴ — derivedStateOf vs remember

| | `remember` | `derivedStateOf` |
|---|---|---|
| Computation | هر recomposition | فقط وقتی state تغییر کند |
| Use case | simple values | computed/expensive values |
| Performance | کمتر بهینه | بیشتر بهینه |

---

## بخش ۵ — rememberSaveable برای List

```kotlin
// برای list ساده
var items by rememberSaveable {
    mutableStateOf(listOf("A", "B", "C"))
}

// برای mutableStateListOf — نیاز به custom saver
val listSaver = listSaver(
    save = { it.toList() },
    restore = { mutableStateListOf(*it.toTypedArray()) }
)
val items = rememberSaveable(saver = listSaver) {
    mutableStateListOf<String>()
}
```

---

## بخش ۶ — Process Death vs Configuration Change

| Event | `remember` | `rememberSaveable` | `ViewModel` |
|---|---|---|---|
| Recomposition | ✅ | ✅ | ✅ |
| Rotation | ❌ | ✅ | ✅ |
| Process death | ❌ | ✅ | ❌ (نیاز به SavedStateHandle) |
| App restart | ❌ | ❌ | ❌ |

---

## بخش ۷ — Common Mistakes

| اشتباه | درست |
|---|---|
| `remember` برای important state | `rememberSaveable` |
| `rememberSaveable` برای همه‌چیز | فقط برای UI state مهم |
| فراموش کردن `key` در derivedStateOf | dependencies را specify کنید |
| `derivedStateOf` برای simple values | `remember` کافی است |
| custom type بدون Saver | `@Parcelize` یا `Saver` |

---

## جمع‌بندی

در این جلسه `rememberSaveable`، `derivedStateOf`، `Saver` و state persistence را یاد گرفتید.

**جلسهٔ بعد:** `09-compose-state-and-side-effects/session-69-snapshotflow/` — snapshotFlow
