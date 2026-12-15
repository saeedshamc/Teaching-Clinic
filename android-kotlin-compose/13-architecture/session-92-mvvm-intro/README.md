# جلسه ۹۲ — MVVM و ViewModel

## اهداف یادگیری

- MVVM architecture را بشناسید.
- `ViewModel` و `viewModelScope` را استفاده کنید.
- `StateFlow` و `collectAsState` برای UI state.
- `viewModel()` composable برای ViewModel instance.
- `SavedStateHandle` برای state persistence.

## پیش‌نیازها

- جلسهٔ ۹۱ کامل شده باشد.
- Coroutines و Flow را بشناسید.

## زمان پیشنهادی

۴۵ دقیقه.

---

## بخش ۱ — چرا MVVM؟

MVVM (Model-View-ViewModel) separation of concerns:

- **Model** — data و business logic
- **View** — UI (Compose)
- **ViewModel** — UI state و presentation logic

### Benefits

- Testable — ViewModel بدون UI تست می‌شود
- Lifecycle-aware — ViewModel در configuration changes زنده می‌ماند
- Unidirectional data flow — state از ViewModel به View

---

## بخش ۲ — ViewModel Basics

```kotlin
class CounterViewModel : ViewModel() {
    private val _count = MutableStateFlow(0)
    val count: StateFlow<Int> = _count.asStateFlow()

    private val _isLoading = MutableStateFlow(false)
    val isLoading: StateFlow<Boolean> = _isLoading.asStateFlow()

    fun increment() {
        _count.value++
    }

    fun simulateLoad() {
        viewModelScope.launch {
            _isLoading.value = true
            delay(1000)
            _count.value = 42
            _isLoading.value = false
        }
    }
}
```

---

## بخش ۳ — Using ViewModel in Compose

```kotlin
@Composable
fun CounterScreen() {
    val viewModel: CounterViewModel = viewModel()
    val count by viewModel.count.collectAsState()
    val isLoading by viewModel.isLoading.collectAsState()

    Column {
        Text("Count: $count")
        Text("Loading: $isLoading")
        Button(onClick = { viewModel.increment() }) { Text("Increment") }
    }
}
```

---

## بخش ۴ — ViewModel Lifecycle

- `ViewModel` در configuration changes (rotation) زنده می‌ماند
- `ViewModel` وقتی آخرین reference از بین برود destroy می‌شود
- `viewModelScope` وقتی ViewModel destroy شود cancel می‌شود

---

## بخش ۵ — SavedStateHandle

```kotlin
class MyViewModel(savedStateHandle: SavedStateHandle) : ViewModel() {
    private val userId: Int = savedStateHandle["userId"] ?: 0

    private val _user = MutableStateFlow<User?>(null)
    val user: StateFlow<User?> = _user.asStateFlow()

    init {
        loadUser(userId)
    }

    private fun loadUser(id: Int) {
        viewModelScope.launch {
            _user.value = repository.getUser(id)
        }
    }
}
```

---

## بخش ۶ — Common Mistakes

| اشتباه | درست |
|---|---|
| ViewModel با Context | ViewModel بدون Context |
| heavy work در ViewModel | Repository برای data |
| forget `asStateFlow()` | `asStateFlow()` برای read-only |
| `viewModel()` در loop | فقط یک بار در composable |
| forget `viewModelScope` | `viewModelScope` برای coroutines |

---

## جمع‌بندی

در این جلسه MVVM، ViewModel، StateFlow، `viewModelScope` و `SavedStateHandle` را یاد گرفتید.

**جلسهٔ بعد:** `13-architecture/session-93-udf-stateflow/` — UDF و StateFlow
