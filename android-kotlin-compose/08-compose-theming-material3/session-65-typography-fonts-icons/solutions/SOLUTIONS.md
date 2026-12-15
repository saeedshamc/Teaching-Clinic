# راه‌حل تمرین‌های جلسه ۶۵

## آسان

```kotlin
Text("Title", style = MaterialTheme.typography.headlineMedium)
```

```kotlin
Text("Custom", fontSize = 20.sp, fontWeight = FontWeight.Bold)
```

```kotlin
Icon(Icons.Filled.Home, "Home")
```

## متوسط

```kotlin
Text("Serif", fontFamily = FontFamily.Serif)
Text("Mono", fontFamily = FontFamily.Monospace)
```

```kotlin
Text("Bold", fontWeight = FontWeight.Bold)
```

## سخت

```kotlin
// res/font/myfont.ttf + FontFamily(Font(R.font.myfont))
```

```kotlin
// dependency: material-icons-extended
implementation("androidx.compose.material:material-icons-extended")
```
