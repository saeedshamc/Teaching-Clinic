# راه‌حل تمرین‌های جلسه ۱۹

## آسان

```kotlin
fun String.addSuffix(s: String) = this + s
val Int.isEven: Boolean get() = this % 2 == 0
fun <T> List<T>.lastOrDefault(d: T): T = lastOrNull() ?: d
```

## متوسط

### ۴. palindrome
```kotlin
val String.isPalindrome: Boolean
    get() {
        val clean = lowercase().filter { it.isLetterOrDigit() }
        return clean == clean.reversed()
    }
```

### ۵. member vs extension
```kotlin
class Test(val x: Int) {
    fun value() = "member $x"
}
fun Test.value() = "extension $x"   // member اولویت دارد
```

## سخت

### ۶. scope
```kotlin
internal fun String.internalExt() = this + " internal"
class Foo {
    private fun String.privateExt() = this + " private"
}
```

### ۷. chain
```kotlin
fun String.trimAndUpper() = trim().uppercase()
fun String.addSuffix(s: String) = this + s
val result = "  hello  ".trimAndUpper().addSuffix("!")
```
