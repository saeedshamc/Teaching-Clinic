# جلسه ۱۹ — Extension Functions

## اهداف یادگیری

- Extension function چیست و syntax آن.
- Difference بین extension و member function.
- Extension property.
- Scope و visibility extensionها.
- الگوهای واقعی: `String.addSuffix`, `List.shuffle`.

## پیش‌نیازها

- جلسهٔ ۱۸ کامل شده باشد.

## زمان پیشنهادی

۵۰ دقیقه.

---

## بخش ۱ — Syntax

```kotlin
fun String.addExclamation(): String = this + "!"
fun Int.double(): Int = this * 2

val name = "Saeed"
println(name.addExclamation())   // Saeed!
println(5.double())              // 10
```

ساختار: `fun ReceiverType.functionName(params): ReturnType`

`this` داخل extension به receiver اشاره می‌کند.

---

## بخش ۲ — Extension vs Member

```kotlin
class Person(val name: String) {
    fun greet() = println("Hello $name")   // member
}

fun Person.farewell() = println("Bye $name")  // extension

val p = Person("Saeed")
p.greet()      // member — همیشه در دسترس
p.farewell()   // extension — باید import شود اگر در فایل/پکیج دیگر باشد
```

- Member function همیشه بر extension اولویت دارد اگر هر دو با signature یکسان باشند.
- Extension نمی‌تواند state اضافه کند (فقط function/property computed).

---

## بخش ۳ — Extension Property

```kotlin
val String.wordCount: Int
    get() = trim().split(Regex("\\s+")).size

val String.isPalindrome: Boolean
    get() {
        val clean = lowercase().filter { it.isLetterOrDigit() }
        return clean == clean.reversed()
    }

println("Hello World".wordCount)   // 2
println("level".isPalindrome)      // true
```

نمی‌توان backing field داشت — فقط computed.

---

## بخش ۴ — Generic Extension

```kotlin
fun <T> List<T>.secondOrNull(): T? = getOrNull(1)
fun <T> T?.orDefault(default: T): T = this ?: default

val nums = listOf(1, 2, 3)
println(nums.secondOrNull())   // 2

val name: String? = null
println(name.orDefault("Guest"))   // Guest
```

---

## بخش ۵ — Scope و Visibility

```kotlin
// top-level — در همه‌جا در دسترس (با import)
fun String.shout() = uppercase() + "!"

// داخل class — فقط برای آن class
class MyClass {
    fun String.privateExt() = this + " private"   // فقط در MyClass
}

// internal — در ماژول
internal fun String.internalExt() = this + " internal"
```

---

## بخش ۶ — Examples from stdlib

```kotlin
"hello".reversed()           // olleh
listOf(1,2,3).map { it * 2 }  // extension + lambda
"hello".let { ... }          // scope function (extension روی T)
```

---

## اشتباهات رایج

| اشتباه | درست |
|---|---|
| extension با state | extension فقط computed property |
| `fun String.foo()` بدون return type | return type را بنویسید یا `=` بگذارید |
| shadow کردن member | member همیشه اولویت دارد |
| extension برای همه‌جا | scope را محدود کنید (internal/private) |

---

## جمع‌بندی

در این جلسه extension function و property، generic extension و scope را یاد گرفتید.

**جلسهٔ بعد:** `02-kotlin-oop-and-idioms/session-20-scope-functions/` — Scope Functions
