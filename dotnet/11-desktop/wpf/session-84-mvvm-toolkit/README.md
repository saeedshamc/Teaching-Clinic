# جلسه ۸۴ — MVVM Toolkit

## اهداف یادگیری
- CommunityToolkit.Mvvm
- `[ObservableProperty]` attribute
- `[RelayCommand]` attribute
- Source generators برای boilerplate reduction

## پیش‌نیازها
- جلسهٔ ۸۳

## مدت زمان پیشنهادی
۴۰ دقیقه

---

## ۱. نصب

```bash
dotnet add package CommunityToolkit.Mvvm
```

## ۲. ObservableObject

```csharp
// به‌جای INotifyPropertyChanged دستی
public partial class MainViewModel : ObservableObject
{
    [ObservableProperty]
    private int _counter;

    [ObservableProperty]
    private string _name = "";
}
```

`[ObservableProperty]` روی field — property auto-generated با INPC.

## ۳. RelayCommand

```csharp
[RelayCommand]
private void Increment()
{
    Counter++;
}

// Generates: IncrementCommand property
// XAML: <Button Command="{Binding IncrementCommand}"/>
```

## ۴. CanExecute

```csharp
[RelayCommand(CanExecute = nameof(CanIncrement))]
private void Increment() { Counter++; }

private bool CanIncrement => Counter < 10;

// Notify CanExecute changed
IncrementCommand.NotifyCanExecuteChanged();
```

## ۵. Async Commands

```csharp
[RelayCommand]
private async Task LoadDataAsync()
{
    IsLoading = true;
    await Task.Delay(1000);
    IsLoading = false;
}
```

## ۶. Comparison: Manual vs Toolkit

| Manual | Toolkit |
|---|---|
| `INotifyPropertyChanged` interface | `ObservableObject` base |
| Property با `OnPropertyChanged` | `[ObservableProperty]` field |
| `RelayCommand` class | `[RelayCommand]` method |
| Boilerplate heavy | Minimal code |

## ۷. ObservableProperty Naming

```csharp
[ObservableProperty]
private string _firstName = "";

// Generates: FirstName property (PascalCase, no underscore)
```

## ۸. Best Practices

- `partial` class برای source generators
- `_camelCase` fields → `PascalCase` properties
- `NotifyCanExecuteChanged` برای dynamic commands
- `AsyncRelayCommand` برای async operations

## ۹. Other Toolkit Features

- `ObservableValidator` — validation
- `RelayCommand<T>` — generic commands
- `ObservableRecipient` — messaging

## ۱۰. When to Use

- Production apps — less boilerplate
- Team projects — consistent patterns
- Complex ViewModels — maintainable

## جمع‌بندی
- MVVM Toolkit = less boilerplate
- `[ObservableProperty]` برای properties
- `[RelayCommand]` برای commands
- Source generators برای compile-time code
- جلسهٔ بعد: Styles و Templates
