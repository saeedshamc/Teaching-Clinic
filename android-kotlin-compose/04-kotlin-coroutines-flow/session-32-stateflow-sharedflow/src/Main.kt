import kotlinx.coroutines.*
import kotlinx.coroutines.flow.*

data class UiState(val isLoading: Boolean = false, val data: List<String> = emptyList(), val error: String? = null)
data class Event(val type: String, val message: String)

class ViewModel {
    private val _uiState = MutableStateFlow(UiState())
    val uiState: StateFlow<UiState> = _uiState.asStateFlow()

    private val _events = MutableSharedFlow<Event>(replay = 1)
    val events: SharedFlow<Event> = _events.asSharedFlow()

    fun loadData() {
        viewModelScope.launch {
            _uiState.value = UiState(isLoading = true)
            delay(1000)   // شبیه‌سازی network
            _uiState.value = UiState(data = listOf("Item1", "Item2", "Item3"))
            _events.emit(Event("SUCCESS", "Data loaded"))
        }
    }

    fun refresh() {
        viewModelScope.launch {
            _uiState.value = UiState(isLoading = true)
            delay(500)
            _uiState.value = UiState(data = listOf("New1", "New2"))
        }
    }
}

private val viewModelScope = CoroutineScope(Dispatchers.Default + Job())

fun main() = runBlocking {
    val vm = ViewModel()

    // collect state
    val stateJob = launch {
        vm.uiState.collect { state ->
            println("State: loading=${state.isLoading}, data=${state.data}, error=${state.error}")
        }
    }

    // collect events
    val eventJob = launch {
        vm.events.collect { event ->
            println("Event: ${event.type} - ${event.message}")
        }
    }

    delay(100)
    vm.loadData()
    delay(1500)
    vm.refresh()
    delay(1000)

    stateJob.cancel()
    eventJob.cancel()
    viewModelScope.cancel()
}
