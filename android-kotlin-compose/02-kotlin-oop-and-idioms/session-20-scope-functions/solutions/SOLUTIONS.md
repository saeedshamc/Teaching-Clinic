# راه‌حل تمرین‌های جلسه ۲۰

## آسان

```kotlin
val s: String? = "hello"
val upper = s?.let { it.uppercase() }
val sb = StringBuilder().apply { append("Hi") }
val list = listOf(1).also { println("size: ${it.size}") }
```

## متوسط

```kotlin
val area = Rectangle(5, 10).run { width * height }
with(person) { println("$name is $age") }
```

## سخت

### ۶. زنجیره
```kotlin
val result = User().apply {
    name = "Saeed"
    age = 30
}.also {
    println("Created user")
}.let {
    "${it.name} (${it.age})"
}
```

### ۷. مقایسه
```kotlin
val obj = Any()
obj.let { println("let: $it") }        // it
obj.run { println("run: $this") }      // this
obj.apply { println("apply: $this") }  // this, returns obj
obj.also { println("also: $it") }      // it, returns obj
with(obj) { println("with: $this") }   // this
```
