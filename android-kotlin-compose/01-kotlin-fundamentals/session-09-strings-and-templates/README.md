# جلسه ۹ — رشته‌ها و Template

## اهداف یادگیری

- String template و raw string را بشناسید.
- متدهای پرکاربرد String را یاد بگیرید.
- `trimIndent` و `trimMargin` برای متن چندخطی.
- تبدیل و format کردن رشته‌ها.

## پیش‌نیازها

- جلسهٔ ۸ (توابع) کامل شده باشد.

## زمان پیشنهادی

۵۵ دقیقه.

---

## بخش ۱ — String Template

```kotlin
val name = "Saeed"
val age = 30

println("Name: $name")                    // ساده
println("Age: ${age + 1}")                // expression
println("Name: ${name.uppercase()}")      // method call
println("${name.length} chars")           // property
```

قانون: `$` برای متغیر ساده، `${}` برای expression.

---

## بخش ۲ — Raw String (چندخطی)

```kotlin
val text = """
    Hello,
    This is a multi-line string.
    No need for \n.
"""
```

در raw string `$` هم کار می‌کند ولی `\` escape نمی‌شود.

### trimIndent و trimMargin

```kotlin
val json = """
    {
        "name": "Saeed",
        "age": 30
    }
""".trimIndent()

val code = """
    line1
    line2
""".trimMargin()
```

---

## بخش ۳ — متدهای String

```kotlin
val s = "Hello World"

s.length          // 11
s.uppercase()     // "HELLO WORLD"
s.lowercase()     // "hello world"
s.capitalize()    // "Hello world" (deprecated در Kotlin جدید)
s.trim()          // حذف فاصله‌های ابتدا/انتها
s.substring(0, 5) // "Hello"
s.replace("o", "0") // "Hell0 W0rld"
s.contains("World") // true
s.startsWith("Hello") // true
s.endsWith("World")   // true
s.split(" ")          // ["Hello", "World"]
s.reversed()          // "dlroW olleH"
s.toInt()             // اگر عدد باشد
```

### چک کردن خالی

```kotlin
val s = ""
s.isEmpty()    // true
s.isBlank()    // true (فقط فاصله هم حساب می‌شود)
s.isNotEmpty() // false
```

---

## بخش 4 — Format

```kotlin
val pi = 3.14159
println("%.2f".format(pi))        // 3.14
println("%05d".format(42))        // 00042
println("%-10s|".format("Hi"))    // Hi        |

// یا با String.format
val formatted = String.format("Name: %-10s Age: %d", "Saeed", 30)
println(formatted)
```

---

## بخش ۵ — مقایسه رشته

```kotlin
val a = "Hello"
val b = "Hello"
val c = "hello"

a == b      // true (محتوا)
a == c      // false (case-sensitive)
a.equals(c, ignoreCase = true)  // true
a === b     // true برای string literal (interned) ولی برای dynamic ممکن است false باشد
```

> همیشه برای مقایسهٔ رشته از `==` استفاده کنید، نه `===`.

---

## اشتباهات رایج

| اشتباه | درست |
|---|---|
| `"Name: " + name` | `"Name: $name"` |
| `"${name}"` برای متغیر ساده | `"$name"` کافی است |
| `s = s + "!"` در حلقه | `StringBuilder` یا `joinToString` |
| `"a" == "a"` با `equals` | `==` در Kotlin همان `equals` است |

---

## جمع‌بندی

در این جلسه String template، raw string، متدهای String و format را یاد گرفتید.

**جلسهٔ بعد:** `01-kotlin-fundamentals/session-10-collections-basics/` — کالکشن‌های پایه
