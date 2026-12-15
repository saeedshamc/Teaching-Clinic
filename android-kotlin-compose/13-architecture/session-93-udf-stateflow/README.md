# جلسه ۹۳ — UDF و StateFlow

## اهداف یادگیری

- Unidirectional Data Flow (UDF) را بشناسید.
- Single `UiState` data class برای state management.
- `MutableStateFlow.update` را برای immutable updates استفاده کنید.
- `copy()` برای state transitions.
- Error handling در UiState.

## پیش‌نیازها

- جلسهٔ ۹۲ کامل شده باشد.
- StateFlow را بشناسید.

## زمان پیشنهادی

۴۵ دقیقه.

---

## بخش ۱ — چرا UDF؟

Unidirectional Data Flow:

- **Events** flow down (user actions → ViewModel)
- **State** flows up (ViewModel → UI)

### Benefits

- Predictable — state فقط از یک source
- Testable — state transitions آسان تست می‌شوند
- Debuggable — state changes traceable

---

## بخش ۲ — Single UiState

به جای multiple StateFlows، یک `UiState` data class:

```kotlin
data class CounterUiState(
    val count: Int = 0,
    val isLoading: Boolean = false,
    val error: String? = null,
    val lastAction: String = "None"
)

class CounterViewModel : ViewModel() {
    private val _uiState = MutableStateFlow(CounterUiState())
    val uiState: StateFlow<CounterUiState> = _uiState.asStateFlow()

    fun increment() {
        _uiState.update { it.copy(count = it.count + 1, lastAction = "Increment") }
    }

    fun simulateLoad() {
        viewModelScope.launch {
            _uiState.update { it.copy(isLoading = true, error = null) }
            delay(1000)
            _uiState.update {
                it.copy(count = 42, isLoading = false, lastAction = "Loaded")
            }
        }
    }

    fun simulateError() {
        viewModelScope.launch {
            _uiState.update { it.copy(isLoading = true, error = null) }
            delay(500)
            _uiState.update {
                it.copy(isLoading = false, error = "Failed", lastAction = "Error")
            }
        }
    }
}
```

---

## بخش ۳ — Using UiState in Compose

```kotlin
@Composable
fun CounterScreen(viewModel: CounterViewModel = viewModel()) {
    val uiState by viewModel.uiState.collectAsState()

    Column {
        Text("Count: ${uiState.count}")
        Text("Loading: ${uiState.isLoading}")
        Text("Error: ${uiState.error ?: "None"}")
        Text("Last action: ${uiState.lastAction}")

        Button(onClick = { viewModel.increment() }) { Text("Increment") }
        Button(onClick = { viewModel.simulateLoad() }) { Text("Load") }
        Button(onClick = { viewModel.simulateError() }) { Text("Error") }
    }
}
```

---

## بخش ۴ — MutableStateFlow.update

```kotlin
// Instead of:
_uiState.value = _uiState.value.copy(count = _uiState.value.count + 1)

// Use:
_uiState.update { it.copy(count = it.count + 1) }
```

`update` thread-safe است و race conditions را handle می‌کند.

---

## بخش ۵ — Common Mistakes

| اشتباه | درست |
|---|---|
| multiple StateFlows برای related state | single UiState data class |
| direct `_uiState.value` mutation | `_uiState.update { }` |
| forget `asStateFlow()` | `asStateFlow()` برای read-only |
| mutable UiState | immutable data class |
| forget `copy()` | `copy()` برای state transitions |

---

## جمع‌بندی

در این جلسه UDF، single UiState، `MutableStateFlow.update` و immutable state updates را یاد گرفتید.

**جلسهٔ بعد:** `13-architecture/session-94-repository-pattern/` — Repository Pattern
