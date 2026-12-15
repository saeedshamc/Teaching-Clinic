# راه‌حل تمرین‌های جلسه ۹۰

## آسان

```kotlin
IconButton(
    onClick = { },
    modifier = Modifier.semantics {
        contentDescription = "Like"
    }
) { Icon(Icons.Default.Favorite, null) }
```

```kotlin
Text("Title", modifier = Modifier.semantics { heading() })
```

```kotlin
Surface(
    modifier = Modifier
        .clickable { }
        .semantics { role = Role.Button }
)
```

## متوسط

```kotlin
.semantics {
    stateDescription = if (liked) "Liked" else "Not liked"
}
```

```kotlin
.semantics {
    liveRegion = LiveRegionMode.Polite
}
```

## سخت

```kotlin
.semantics(mergeDescendants = true) {
    contentDescription = "Custom component"
}
```
