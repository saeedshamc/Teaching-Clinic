# راه‌حل تمرین‌های جلسه ۵۹

## آسان

```kotlin
Layout(content = { Text("A"); Text("B") }) { measurables, constraints ->
    val placeables = measurables.map { it.measure(constraints) }
    layout(constraints.maxWidth, constraints.maxHeight) {
        placeables.forEach { it.place(0, 0) }
    }
}
```

## متوسط

```kotlin
// FlowRow — در src/ موجود است
FlowRow(horizontalSpacing = 8.dp, verticalSpacing = 8.dp) { }
```

## سخت

```kotlin
// IntrinsicSize
Modifier.height(IntrinsicSize.Min)
```

```kotlin
// SubcomposeLayout
SubcomposeLayout { measurables, constraints ->
    val subcompose = subcompose("content") { Text("Dynamic") }
    // ...
}
```
