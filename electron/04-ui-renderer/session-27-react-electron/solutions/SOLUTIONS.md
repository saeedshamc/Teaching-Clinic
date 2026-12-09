# پاسخ‌ها
## آسان
1. تغییر در App.jsx → صفحه بدون reload به‌روز می‌شود
2. `components/Task.jsx` با props {task, onToggle, onDelete}
## متوسط
3. `useReducer` با action های ADD/TOGGLE/DELETE
4. `const [loading,setLoading]=useState(false)` قبل و بعد از await
## سخت
5. `const TasksContext=createContext()` + Provider در main.jsx
6. `setTasks(tasks.map(t=>t.id===id?{...t,done:!t.done}:t))` قبل از await
