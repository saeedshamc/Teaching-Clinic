# جلسه ۲۰ — Scope Functions

## اهداف یادگیری

- پنج scope function (`let`, `run`, `apply`, `also`, `with`) را بشناسید.
- تفاوت `it` و `this` در هر کدام را بفهمید.
- چه زمانی از کدام استفاده کنیم.
- الگوهای ترکیبی: null safety + transformation + chaining.

## پیش‌نیازها

- جلسهٔ ۱۹ کامل شده باشد.

## زمان پیشنهادی

۵۵ دقیقه.

---

## بخش ۱ — let

```kotlin
val name: String? = "Saeed"
val length = name?.let { it.length }   // فقط اگر null نباشد
```

- Receiver: هر نوع (مخصوصاً nullable با `?.`)
- داخل: `it` (یا نام دلخواه)
- برمی‌گرداند: نتیجهٔ lambda (آخرین expression)
- استفاده: transformation روی یک مقدار، null safety

```kotlin
fun process(user: User?): String {
    return user?.let { "${it.name} is ${it.age}" } ?: "Unknown"
}
```

---

## بخش ۲ — run

```kotlin
val result = "hello".run {
    this.uppercase()   // this = "hello"
}
// "HELLO"
```

- Receiver: هر نوع
- داخل: `this` (receiver)
- برمی‌گرداند: نتیجهٔ lambda
- استفاده: وقتی می‌خواهید چند متد را روی یک object صدا بزنید و نتیجه بگیرید

```kotlin
val area = Rectangle(5, 10).run {
    width * height   // this.width, this.height
}
```

---

## بخش ۳ — apply

```kotlin
val person = Person().apply {
    name = "Saeed"
    age = 30
    city = "Tehran"
}
// person برگردانده می‌شود
```

- Receiver: هر نوع
- داخل: `this`
- برمی‌گرداند: **خود receiver** (نه نتیجهٔ lambda)
- استفاده: پیکربندی object — set کردن چند property

```kotlin
val sb = StringBuilder().apply {
    append("Hello")
    append(" ")
    append("World")
}
```

---

## بخش ۴ — also

```kotlin
val list = mutableListOf(1, 2, 3).also {
    println("Created: ${it.size} items")
    it.add(4)
}
// list برگردانده می‌شود
```

- Receiver: هر نوع
- داخل: `it`
- برمی‌گرداند: **خود receiver**
- استفاده: side effect — logging، validation، بدون تغییر ماهیت

```kotlin
val file = File("data.txt").also {
    println("Using file: ${it.absolutePath}")
}
```

---

## بخش ۵ — with

```kotlin
val result = with(StringBuilder()) {
    append("Hello")
    append(" ")
    append("World")
    toString()
}
```

- Receiver: هر نوع (به‌عنوان پارامتر اول)
- داخل: `this`
- برمی‌گرداند: نتیجهٔ lambda
- استفاده: وقتی نمی‌خواهید extension call — یک object را به‌عنوان receiver به چند خط بدهید

```kotlin
with(person) {
    println("Name: $name, Age: $age")
}
```

---

## بخش ۶ — مقایسه

| Function | Receiver | `this` یا `it` | Return | استفاده |
|---|---|---|---|---|
| `let` | any | `it` | lambda result | transform, null safety |
| `run` | any | `this` | lambda result | چند متد، نتیجه |
| `apply` | any | `this` | receiver | پیکربندی object |
| `also` | any | `it` | receiver | side effect |
| `with` | any (پارامتر) | `this` | lambda result | context block |

---

## بخش ۷ — ترکیب‌ها

```kotlin
// apply + let
val user = User().apply {
    name = "Saeed"
    age = 30
}.let {
    println("Created: ${it.name}")
}

// also + run
val config = Config().also {
    println("Config created")
}.run {
    load()
    this
}

// with + apply
with(StringBuilder()) {
    append("Hello")
    append(" World")
}.toString()
```

---

## اشتباهات رایج

| اشتباه | درست |
|---|---|
| `apply` برای transform | `let` یا `run` |
| `let` برای پیکربندی | `apply` |
| `also` برای تغییر مقدار | `also` receiver را برمی‌گرداند ولی lambda نتیجه ندارد |
| `with` روی nullable | `?.let` یا `?.run` برای null safety |

---

## جمع‌بندی

در این جلسه پنج scope function و تفاوت‌هایشان را یاد گرفتید — ابزارهای اصلی Kotlin برای کد تمیز.

**جلسهٔ بعد:** `02-kotlin-oop-and-idioms/session-21-operator-overloading/` — Operator Overloading
