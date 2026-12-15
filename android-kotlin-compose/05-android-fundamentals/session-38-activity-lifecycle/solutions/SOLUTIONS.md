# راه‌حل تمرین‌های جلسه ۳۸

## آسان

```kotlin
override fun onCreate(...) { super.onCreate(...); Log.d("TAG", "onCreate") }
```

```kotlin
var count by rememberSaveable { mutableStateOf(0) }
```

```kotlin
val observer = LifecycleEventObserver { _, event -> println(event) }
lifecycle.addObserver(observer)
```

## متوسط

```kotlin
lifecycleOwner.lifecycle.repeatOnLifecycle(Lifecycle.State.STARTED) {
    viewModel.state.collect { /* update UI */ }
}
```

```kotlin
val launcher = rememberLauncherForActivityResult(
    ActivityResultContracts.StartActivityForResult()
) { result -> /* handle */ }
```

## سخت

- `rememberSaveable` برای primitive types و Bundle-serializable types
- ViewModel با SavedStateHandle برای complex state
- تست rotation روی emulator
