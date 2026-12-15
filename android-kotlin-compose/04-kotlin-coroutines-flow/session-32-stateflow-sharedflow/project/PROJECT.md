# پروژه جلسه ۳۲ — Todo App با StateFlow

## هدف

یک Todo app با StateFlow و SharedFlow برای state و events.

## مراحل

1. `data class Todo(val id: Int, val text: String, val done: Boolean)`
2. `class TodoViewModel` با StateFlow برای todos و SharedFlow برای events
3. `addTodo`, `toggleTodo`, `deleteTodo` functions
4. collect و نمایش.

## معیار موفقیت

State به‌درستی update شود و events emit شوند.
