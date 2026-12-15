# راه‌حل تمرین‌های جلسه ۴۶

## آسان

```kotlin
@Composable
fun MyText(text: String) { Text(text) }

@Composable
fun MyButton(onClick: () -> Unit) { Button(onClick) { Text("Click") } }
```

## متوسط

```kotlin
Column {
    Greeting("A")
    Greeting("B")   // تو در تو
}
```

## سخت

- recomposition: `var count by remember { mutableStateOf(0) }` و دکمه برای increment
- extract: composableهای کوچک با نام معنادار
