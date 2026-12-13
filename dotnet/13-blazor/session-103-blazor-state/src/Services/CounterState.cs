namespace Session103.Services;
public class CounterState
{
    public int Count { get; private set; }
    public event Action? OnChange;
    public void Increment() { Count++; OnChange?.Invoke(); }
    public void Reset() { Count = 0; OnChange?.Invoke(); }
    public void Notify() => OnChange?.Invoke();
}
