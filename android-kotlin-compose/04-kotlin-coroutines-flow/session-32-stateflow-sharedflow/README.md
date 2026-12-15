# جلسه ۳۲ — StateFlow و SharedFlow

## اهداف یادگیری

- StateFlow برای state مدیریت‌شده (مثل LiveData).
- SharedFlow برای events (مثل one-time events).
- تفاوت StateFlow و SharedFlow.
- collectAsState در Compose (پیش‌نمایش).
- stateIn و shareIn برای تبدیل Flow به StateFlow/SharedFlow.

## پیش‌نیازها

- جلسهٔ ۳۱ کامل شده باشد.

## زمان پیشنهادی

۶۰ دقیقه.

---

## بخش ۱ — StateFlow

StateFlow یک Flow است که **همیشه یک مقدار** دارد و آخرین مقدار را به collectorهای جدید می‌دهد:

```kotlin
import kotlinx.coroutines.flow.*

data class UiState(val isLoading: Boolean = false, val data: List<String> = emptyList())

class ViewModel {
    private val _uiState = MutableStateFlow(UiState())
    val uiState: StateFlow<UiState> = _uiState.asStateFlow()

    fun loadData() {
        _uiState.value = UiState(isLoading = true)
        // fetch data
        _uiState.value = UiState(isLoading = false, data = listOf("a", "b", "c"))
    }
}
```

ویژگی‌ها:
- همیشه یک مقدار دارد (initial value)
- فقط آخرین مقدار را نگه می‌دارد
- collector جدید بلافاصله آخرین مقدار را می‌گیرد
- `value` برای get/set
- conflated — اگر collector کند باشد، مقادیر میانی skip می‌شوند

---

## بخش ۲ — MutableStateFlow vs StateFlow

```kotlin
private val _uiState = MutableStateFlow(UiState())   // mutable — فقط داخل class
val uiState: StateFlow<UiState> = _uiState.asStateFlow()   // read-only برای بیرون
```

الگوی encapsulation: private mutable، public read-only.

---

## بخش ۳ — SharedFlow

SharedFlow برای **events** — مقادیری که باید به همهٔ collectors برسند (مثل toast، navigation):

```kotlin
class EventBus {
    private val _events = MutableSharedFlow<String>()
    val events: SharedFlow<String> = _events.asSharedFlow()

    fun sendEvent(event: String) {
        _events.tryEmit(event)   // non-blocking
    }
}
```

تفاوت با StateFlow:
- SharedFlow می‌تواند **بدون مقدار اولیه** باشد
- replay cache — چند مقدار آخر را نگه می‌دارد (پیش‌فرض ۰)
- برای events که باید همه ببینند
- `replay` parameter برای ذخیرهٔ مقادیر

```kotlin
val _events = MutableSharedFlow<String>(replay = 1)   // آخرین event را نگه می‌دارد
```

---

## بخش ۴ — stateIn و shareIn

تبدیل Flow به StateFlow/SharedFlow:

```kotlin
// Flow به StateFlow
val uiState: StateFlow<UiState> = repository.dataFlow
    .map { UiState(data = it) }
    .stateIn(
        scope = viewModelScope,
        started = SharingStarted.WhileSubscribed(5000),
        initialValue = UiState()
    )

// Flow به SharedFlow
val events: SharedFlow<Event> = repository.eventFlow
    .shareIn(
        scope = viewModelScope,
        started = SharingStarted.WhileSubscribed(5000)
    )
```

`WhileSubscribed(5000)` — فقط وقتی collector هست active باشد، ۵ ثانیه بعد از آخرین collector stop شود.

---

## بخش ۵ — collectAsState در Compose

```kotlin
@Composable
fun UserScreen(viewModel: UserViewModel) {
    val uiState by viewModel.uiState.collectAsStateWithLifecycle()

    when {
        uiState.isLoading -> LoadingScreen()
        else -> UserList(uiState.data)
    }
}
```

`collectAsStateWithLifecycle` lifecycle-aware است — در background collect نمی‌کند.

---

## بخش ۶ — StateFlow Operators

```kotlin
val uiState = _uiState
    .map { it.copy(isLoading = false) }
    .stateIn(viewModelScope, SharingStarted.WhileSubscribed(), UiState())
```

---

## بخش ۷ — مثال واقعی: ViewModel

```kotlin
class UserViewModel(private val repo: UserRepository) : ViewModel() {
    private val _uiState = MutableStateFlow(UiState())
    val uiState: StateFlow<UiState> = _uiState.asStateFlow()

    init {
        loadUsers()
    }

    fun loadUsers() {
        viewModelScope.launch {
            _uiState.value = UiState(isLoading = true)
            try {
                val users = repo.getUsers()
                _uiState.value = UiState(data = users)
            } catch (e: Exception) {
                _uiState.value = UiState(error = e.message)
            }
        }
    }
}
```

---

## اشتباهات رایج

| اشتباه | درست |
|---|---|
| `MutableStateFlow` عمومی | `private` mutable، `StateFlow` public |
| SharedFlow برای state | StateFlow برای state، SharedFlow برای events |
| collect در main thread | `collectAsStateWithLifecycle` در Compose |
| فراموش کردن initial value | StateFlow همیشه initial می‌خواهد |

---

## جمع‌بندی

در این جلسه StateFlow و SharedFlow، stateIn/shareIn و collectAsState را یاد گرفتید.

**جلسهٔ بعد:** `04-kotlin-coroutines-flow/session-33-channels-concurrency/` — Channel و Concurrency
