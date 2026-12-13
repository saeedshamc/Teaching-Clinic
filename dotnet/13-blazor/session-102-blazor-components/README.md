# جلسه ۱۰۲ — Blazor Components و Parameters

## اهداف یادگیری
- Component model در Blazor
- Parameters و cascading values
- EventCallback برای communication
- RenderFragment برای child content
- Component lifecycle
-Reusable UI patterns

## پیش‌نیازها
- جلسهٔ ۱۰۱

## مدت زمان پیشنهادی
۴۵ دقیقه

---

## ۱. Component Basics

```razor
@* CounterWidget.razor *@
<div>
    <h3>@Title</h3>
    <p>Count: @count</p>
    <button @onclick="Increment">+1</button>
</div>

@code {
    [Parameter] public string Title { get; set; } = "Counter";
    private int count = 0;
    private void Increment() => count++;
}
```

استفاده:
```razor
<CounterWidget Title="My Counter" />
```

## ۲. Parameters

```csharp
[Parameter] public int InitialCount { get; set; }
[Parameter] public string Title { get; set; } = "";
[Parameter] public RenderFragment? ChildContent { get; set; }
```

Parameters از parent به child — یک‌طرفه.

## ۳. EventCallback — Child → Parent

```razor
@* Child *@
<button @onclick="NotifyParent">Click</button>
@code {
    [Parameter] public EventCallback<int> OnCountChanged { get; set; }
    private async Task NotifyParent()
        => await OnCountChanged.InvokeAsync(count);
}

@* Parent *@
<CounterWidget OnCountChanged="HandleCount" />
@code {
    private void HandleCount(int count) { /* ... */ }
}
```

## ۴. RenderFragment — Child Content

```razor
@* Card.razor *@
<div class="card">
    <h3>@Title</h3>
    @ChildContent
</div>
@code {
    [Parameter] public string? Title { get; set; }
    [Parameter] public RenderFragment? ChildContent { get; set; }
}

@* Usage *@
<Card Title="My Card">
    <p>Custom content here!</p>
    <button>Action</button>
</Card>
```

## ۵. Component Lifecycle

```csharp
protected override void OnInitialized() { }        // once
protected override void OnParametersSet() { }       // parameters changed
protected override void OnAfterRender(bool firstRender) { }
public void Dispose() { }                           // IDisposable
```

## ۶. Cascading Parameters/Values

```csharp
// Parent
<CascadingValue Value="theme" IsFixed="true">
    <ChildComponent />
</CascadingValue>

// Child
[CascadingParameter] public string Theme { get; set; }
```

## ۷. Reusable Components در این جلسه

| Component | کاربرد |
|---|---|
| `CounterWidget` | Counter با parameters و events |
| `DataTable` | Generic table |
| `LoadingSpinner` | Loading state |
| `Card` | Container با title |
| `Modal` | Dialog |
| `ConfirmDialog` | Confirmation |

## ۸. Component Communication Patterns

```
Parent → Child: [Parameter]
Child → Parent: EventCallback
Sibling → Sibling: Shared service / CascadingValue
```

## ۹. Best Practices

- Components را small و focused نگه دارید
- Parameters برای configuration
- EventCallback برای events
- RenderFragment برای flexible content
- IDisposable برای cleanup
- Naming convention: PascalCase

## ۱۰. Component Design

```
Components/
├── Shared/          # Reusable components
│   ├── Card.razor
│   ├── Modal.razor
│   └── DataTable.razor
├── Pages/           # Route pages
└── Layout/          # Layout components
```

## جمع‌بندی
- Parameters برای parent→child
- EventCallback برای child→parent
- RenderFragment برای content
- CascadingValue برای deep hierarchy
- Lifecycle methods برای initialization/cleanup
- جلسهٔ بعد: State Management
