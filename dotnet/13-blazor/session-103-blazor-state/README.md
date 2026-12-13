# جلسه ۱۰۳ — State Management در Blazor

## اهداف یادگیری
- Scoped services برای state
- INotifyPropertyChanged / ObservableObject
- StateHasChanged و event subscription
- Persisted state (LocalStorage)
- State management patterns

## پیش‌نیازها
- جلسهٔ ۱۰۲

## مدت زمان پیشنهادی
۴۵ دقیقه

---

## ۱. State Management Options

| Approach | Scope | Use case |
|---|---|---|
| Component fields | Component | Local UI state |
| Scoped service | Circuit/User | Shared state between components |
| Singleton service | App-wide | Global state |
| CascadingValue | Subtree | Theme, settings |
| LocalStorage | Browser | Persist across sessions |

## ۲. Scoped Service — Counter State

```csharp
public class CounterState
{
    public int Count { get; private set; }
    public event Action? OnChange;

    public void Increment() { Count++; OnChange?.Invoke(); }
    public void Reset() { Count = 0; OnChange?.Invoke(); }
}
```

```csharp
// Program.cs
builder.Services.AddScoped<CounterState>();
```

```razor
@inject CounterState CounterState
@implements IDisposable

<p>Count: @CounterState.Count</p>
<button @onclick="CounterState.Increment">+1</button>

@code {
    protected override void OnInitialized()
        => CounterState.OnChange += StateHasChanged;
    public void Dispose() => CounterState.OnChange -= StateHasChanged;
}
```

## ۳. Scoped vs Singleton vs Transient

| Lifetime | Scope | Example |
|---|---|---|
| Scoped | Per circuit (user) | Cart, user state |
| Singleton | App-wide | App config, cache |
| Transient | Per request | HttpClient handlers |

## ۴. Cart State — Complex Example

```csharp
public class CartState
{
    private readonly List<CartItem> _items = new();
    public IReadOnlyList<CartItem> Items => _items;
    public int ItemCount => _items.Sum(i => i.Quantity);
    public decimal Total => _items.Sum(i => i.Price * i.Quantity);
    public event Action? OnChange;

    public void AddItem(string name, decimal price) { /* ... */ OnChange?.Invoke(); }
    public void RemoveItem(string name) { /* ... */ OnChange?.Invoke(); }
}
```

## ۵. StateHasChanged — Manual Notification

وقتی state خارج از component تغییر می‌کند:

```csharp
CounterState.OnChange += StateHasChanged;
// در Dispose:
CounterState.OnChange -= StateHasChanged;
```

## ۶. Persisted State — LocalStorage

```csharp
@inject IJSRuntime JS

protected override async Task OnAfterRenderAsync(bool firstRender)
{
    if (firstRender)
    {
        var theme = await JS.InvokeAsync<string>("localStorage.getItem", "theme");
        // apply theme
    }
}

private async Task SaveTheme()
    => await JS.InvokeAsync<void>("localStorage.setItem", "theme", theme);
```

## ۷. CascadingValue برای Theme

```razor
<CascadingValue Value="currentTheme" IsFixed="false">
    <MainLayout />
</CascadingValue>

@code {
    [CascadingParameter] public string Theme { get; set; }
}
```

## ۸. State Management Pattern

```
Component → Injects → Scoped Service → Holds State
                ↓
         Event/OnChange → StateHasChanged → Re-render
```

## ۹. Best Practices

- Scoped services برای user-specific state
- OnChange event + IDisposable برای cleanup
- LocalStorage برای persistence
- CascadingValue برای theme/settings
- از Redux-style libraries برای complex apps

## ۱۰. پروژهٔ این جلسه

- CounterState (scoped)
- CartState (scoped با items)
- ThemeState (scoped)
- LocalStorage persistence demo

## جمع‌بندی
- Scoped services = per-user state
- OnChange event برای notification
- StateHasChanged برای re-render
- LocalStorage برای persistence
- جلسهٔ بعد: Forms و Validation
