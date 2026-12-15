# راه‌حل تمرین‌های جلسه ۹

## آسان

```kotlin
val name = "Saeed"; val age = 30
println("Name: $name, Age: $age")
println(name.uppercase())
println("Length: ${name.length}")
```

## متوسط

### ۴. Raw string
```kotlin
val text = """
    Hello
    World
""".trimIndent()
```

### ۵. Split
```kotlin
val csv = "a,b,c"
val parts = csv.split(",")
println(parts)  // [a, b, c]
```

## سخت

### ۶. Format عدد
```kotlin
val num = 12345
val formatted = "%,d".format(num)
println(formatted)  // 12,345
```

### ۷. Palindrome
```kotlin
fun isPalindrome(s: String): Boolean {
    val clean = s.lowercase().filter { it.isLetterOrDigit() }
    return clean == clean.reversed()
}
println(isPalindrome("level"))  // true
```
