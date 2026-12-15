# راه‌حل تمرین‌های جلسه ۸۲

## آسان

```kotlin
AnimatedVisibility(
    visible = visible,
    enter = fadeIn() + expandVertically(),
    exit = fadeOut() + shrinkVertically()
) {
    Text("Content")
}
```

```kotlin
AnimatedContent(targetState = page) { currentPage ->
    Text("Page $currentPage")
}
```

## متوسط

```kotlin
transitionSpec = {
    (slideInHorizontally { it } + fadeIn()) togetherWith
    (slideOutHorizontally { -it } + fadeOut())
}
```

## سخت

```kotlin
@OptIn(ExperimentalSharedTransitionApi::class)
SharedTransitionLayout {
    // shared element transitions between screens
}
```
