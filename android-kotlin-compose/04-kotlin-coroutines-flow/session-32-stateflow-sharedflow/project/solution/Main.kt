import kotlinx.coroutines.*
import kotlinx.coroutines.flow.*

data class Todo(val id: Int, val text: String, val done: Boolean = false)
data class UiState(val todos: List<Todo> = emptyList(), val isLoading: Boolean = false)
data class Event(val type: String, val todoId: Int? = null)

class TodoViewModel {
    private val _uiState = MutableStateFlow(UiState())
    val uiState: StateFlow<UiState> = _uiState.asStateFlow()

    private val _events = MutableSharedFlow<Event>(replay = 0)
    val events: SharedFlow<Event> = _events.asSharedFlow()

    private var nextId = 1

    fun addTodo(text: String) {
        viewModelScope.launch {
            val todo = Todo(nextId++, text)
            _uiState.value = _uiState.value.copy(
                todos = _uiState.value.todos + todo
            )
            _events.emit(Event("ADDED", todo.id))
        }
    }

    fun toggleTodo(id: Int) {
        viewModelScope.launch {
            _uiState.value = _uiState.value.copy(
                todos = _uiState.value.todos.map {
                    if (it.id == id) it.copy(done = !it.done) else it
                }
            )
            _events.emit(Event("TOGGLED", id))
        }
    }

    fun deleteTodo(id: Int) {
        viewModelScope.launch {
            _uiState.value = _uiState.value.copy(
                todos = _uiState.value.todos.filter { it.id != id }
            )
            _events.emit(Event("DELETED", id))
        }
    }
}

private val viewModelScope = CoroutineScope(Dispatchers.Default + Job())

fun main() = runBlocking {
    val vm = TodoViewModel()

    // collect state
    val stateJob = launch {
        vm.uiState.collect { state ->
            println("Todos: ${state.todos.size}")
            state.todos.forEach { println("  [${if (it.done) "x" else " "}] ${it.text}") }
        }
    }

    // collect events
    val eventJob = launch {
        vm.events.collect { event ->
            println("Event: ${event.type} id=${event.todoId}")
        }
    }

    delay(100)
    vm.addTodo("Buy milk")
    vm.addTodo("Walk dog")
    vm.addTodo("Read book")
    delay(300)
    vm.toggleTodo(2)
    delay(300)
    vm.deleteTodo(1)
    delay(500)

    stateJob.cancel()
    eventJob.cancel()
    viewModelScope.cancel()
}
