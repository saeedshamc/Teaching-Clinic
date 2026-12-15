# راه‌حل تمرین‌های جلسه ۹۲

## آسان

```kotlin
class CounterViewModel : ViewModel() {
    private val _count = MutableStateFlow(0)
    val count: StateFlow<Int> = _count.asStateFlow()

    fun increment() { _count.value++ }
}
```

```kotlin
val viewModel: CounterViewModel = viewModel()
val count by viewModel.count.collectAsState()
```

## متوسط

```kotlin
viewModelScope.launch {
    delay(1000)
    _count.value = 42
}
```

## سخت

```kotlin
class MyViewModel(savedStateHandle: SavedStateHandle) : ViewModel() {
    private val userId: Int = savedStateHandle["userId"] ?: 0
}
```
