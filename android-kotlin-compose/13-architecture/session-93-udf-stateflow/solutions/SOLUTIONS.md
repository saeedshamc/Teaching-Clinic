# راه‌حل تمرین‌های جلسه ۹۳

## آسان

```kotlin
data class CounterUiState(
    val count: Int = 0,
    val isLoading: Boolean = false,
    val error: String? = null
)
```

```kotlin
private val _uiState = MutableStateFlow(CounterUiState())
val uiState: StateFlow<CounterUiState> = _uiState.asStateFlow()

fun increment() {
    _uiState.update { it.copy(count = it.count + 1) }
}
```

## متوسط

```kotlin
_uiState.update {
    it.copy(isLoading = true, error = null)
}
```

## سخت

```kotlin
combine(flow1, flow2) { a, b -> a to b }
    .onEach { (a, b) -> _uiState.update { it.copy(field1 = a, field2 = b) } }
    .launchIn(viewModelScope)
```
