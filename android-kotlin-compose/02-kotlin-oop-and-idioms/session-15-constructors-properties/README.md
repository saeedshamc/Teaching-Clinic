# جلسه ۱۵ — Constructor و Property

## اهداف یادگیری

- Secondary constructor و delegation بین constructorها را بفهمید.
- `lateinit` و `by lazy` برای property را بشناسید.
- Property delegation (`by`) را ببینید.
- Backing field و custom accessor را عمیق‌تر کنید.

## پیش‌نیازها

- جلسهٔ ۱۴ کامل شده باشد.

## زمان پیشنهادی

۵۵ دقیقه.

---

## بخش ۱ — Secondary Constructor

```kotlin
class Person(val name: String, val age: Int) {
    // secondary constructor — باید به primary delegate کند
    constructor(name: String) : this(name, 0)

    constructor() : this("Unknown", 0)
}

val p1 = Person("Saeed", 30)
val p2 = Person("Ali")       // age = 0
val p3 = Person()            // Unknown, 0
```

قانون: secondary constructor باید با `this(...)` به primary (یا secondary دیگر) delegate کند.

---

## بخش ۲ — Primary vs Secondary

```kotlin
class Rectangle(val width: Int, val height: Int) {
    // primary: Rectangle(10, 20)

    constructor(side: Int) : this(side, side)   // مربع

    constructor() : this(0, 0)
}
```

---

## بخش ۳ — lateinit

برای propertyهای `var` که بعداً مقدار می‌گیرند:

```kotlin
class Service {
    lateinit var client: HttpClient   // فقط var، فقط non-null type، نه primitive

    fun init() {
        client = HttpClient()
    }
}
```

محدودیت‌ها:
- فقط `var` (نه `val`)
- فقط non-primitive type (نه Int, Boolean)
- قبل از دسترسی باید مقدار بگیرد — وگرنه `UninitializedPropertyAccessException`

چک کردن:

```kotlin
if (::client.isInitialized) { ... }   // فقط در همان کلاس
```

---

## بخش ۴ — by lazy برای Property

```kotlin
class Config {
    val data by lazy {
        println("Loading...")
        loadFromFile()
    }
}
```

- فقط یک بار محاسبه می‌شود
- thread-safe پیش‌فرض
- برای `val` مناسب است

---

## بخش ۵ — Property Delegation

### Observable

```kotlin
class User {
    var name: String by Delegates.observable("") { prop, old, new ->
        println("$old -> $new")
    }
}
```

### Vetoable

```kotlin
class Account {
    var balance: Double by Delegates.vetoable(0.0) { prop, old, new ->
        new >= 0   // اگر false باشد مقدار تغییر نمی‌کند
    }
}
```

### Map Delegation

```kotlin
class User(val map: Map<String, Any?>) {
    val name: String by map
    val age: Int by map
}

val u = User(mapOf("name" to "Saeed", "age" to 30))
println(u.name)  // Saeed
println(u.age)   // 30
```

---

## بخش ۶ — Const و Backing Field

```kotlin
class Constants {
    companion object {
        const val MAX_SIZE = 100   // compile-time constant
    }

    private var _count = 0
    val count: Int
        get() = _count   // فقط getter، بدون setter

    fun increment() { _count++ }
}
```

`_count` برای backing field وقتی نمی‌خواهید setter عمومی باشد.

---

## اشتباهات رایج

| اشتباه | درست |
|---|---|
| secondary بدون delegate به primary | `constructor(x) : this(...)` |
| `lateinit var x: Int` | فقط non-primitive: `String`, `List` و... |
| `lateinit val` | `lateinit` فقط برای `var` است |
| `by lazy` برای mutable | `lazy` فقط برای `val` |

---

## جمع‌بندی

در این جلسه secondary constructor، lateinit، by lazy، property delegation و backing field را یاد گرفتید.

**جلسهٔ بعد:** `02-kotlin-oop-and-idioms/session-16-data-sealed-enum/` — Data، Sealed و Enum
