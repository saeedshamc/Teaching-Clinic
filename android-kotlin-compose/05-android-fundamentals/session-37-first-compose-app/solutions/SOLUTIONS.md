# راه‌حل تمرین‌های جلسه ۳۷

## آسان

```kotlin
Text("My Name")
```

```xml
<string name="my_name">My Name</string>
```

```kotlin
@Preview(showBackground = true)
@Composable
fun Preview() { MyFirstAppTheme { Greeting("Preview") } }
```

## متوسط

```kotlin
Scaffold(topBar = { TopAppBar(title = { Text("App") }) }) { padding ->
    Column(Modifier.padding(padding)) { Text("Content") }
}
```

```xml
<color name="my_color">#FF5722</color>
```

## سخت

```kotlin
MaterialTheme(
    colorScheme = lightColorScheme(primary = Color(0xFF6750A4))
) { /* content */ }
```

```kotlin
Column {
    Text("Line 1")
    Text("Line 2")
    Text("Line 3")
}
```
