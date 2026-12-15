# جلسه ۱۴ — کلاس و Object

## اهداف یادگیری

- کلاس، constructor و property را بشناسید.
- `object` (singleton) و companion object را بفهمید.
- `this` و `init` block را ببینید.
- nested class و inner class را مقایسه کنید.

## پیش‌نیازها

- فاز ۱ کامل شده باشد.

## زمان پیشنهادی

۶۰ دقیقه.

---

## بخش ۱ — کلاس پایه

```kotlin
class Person {
    var name: String = ""
    var age: Int = 0

    fun greet() {
        println("Hello, I'm $name, $age years old")
    }
}

val p = Person()
p.name = "Saeed"
p.age = 30
p.greet()
```

### Constructor

```kotlin
class Person(val name: String, var age: Int) {
    fun greet() = println("Hello, I'm $name")
}

val p = Person("Saeed", 30)
```

پارامترهای `val`/`var` در constructor به property تبدیل می‌شوند.

---

## بخش ۲ — Property با Getter/Setter

```kotlin
class Person(val name: String) {
    var age: Int = 0
        get() = field           // getter پیش‌فرض
        set(value) {
            if (value >= 0) field = value  // validation
        }

    val isAdult: Boolean
        get() = age >= 18
}
```

`field` به backing field اشاره می‌کند.

---

## بخش ۳ — init Block

```kotlin
class Person(val name: String, age: Int) {
    var age: Int = age

    init {
        require(age >= 0) { "Age cannot be negative" }
        println("Person created: $name")
    }
}
```

`init` هنگام ساخت object اجرا می‌شود — برای validation.

---

## بخش ۴ — object (Singleton)

```kotlin
object DatabaseConfig {
    val url = "jdbc:mysql://localhost"
    val timeout = 30
}

// استفاده
println(DatabaseConfig.url)
```

فقط یک instance وجود دارد — برای constant، utility، singleton.

### Companion Object

```kotlin
class Person(val name: String) {
    companion object {
        const val KIND = "Human"
        fun create(name: String) = Person(name)
    }
}

val kind = Person.KIND       // بدون ساخت instance
val p = Person.create("Ali") // factory method
```

---

## بخش ۵ — Nested و Inner

```kotlin
class Outer {
    val x = 10

    class Nested {          // static — به Outer دسترسی ندارد
        fun foo() = 20
    }

    inner class Inner {     // non-static — به Outer دسترسی دارد
        fun bar() = x + 5   // x از Outer
    }
}

val n = Outer.Nested()
val i = Outer().Inner()
```

---

## اشتباهات رایج

| اشتباه | درست |
|---|---|
| `class Person { fun Person() }` | constructor در signature کلاس |
| `object` برای همه چیز | فقط برای singleton/utility |
| `inner` وقتی لازم نیست | `inner` فقط وقتی به Outer نیاز است |
| `var age` بدون validation | setter با `field` |

---

## جمع‌بندی

در این جلسه کلاس، constructor، property با getter/setter، init، object و companion را یاد گرفتید.

**جلسهٔ بعد:** `02-kotlin-oop-and-idioms/session-15-constructors-properties/` — Constructor و Property
