# راه‌حل تمرین‌های جلسه ۵۵

## آسان

```kotlin
val (a, b) = createRefs()
Text("A", modifier = Modifier.constrainAs(a) { top.linkTo(parent.top) })
Text("B", modifier = Modifier.constrainAs(b) { top.linkTo(a.bottom) })
```

## متوسط

```kotlin
Row { /* horizontal chain */ }
// یا در ConstraintLayout:
start.linkTo(parent.start)
end.linkTo(parent.end)
```

```kotlin
top.linkTo(parent.top)
bias = 0.3f  // 30% از بالا
```

## سخت

```kotlin
val guideline = createGuidelineFromStart(0.5f)
```

```kotlin
val barrier = createBarrier(start = listOf(ref1.end, ref2.end))
```
