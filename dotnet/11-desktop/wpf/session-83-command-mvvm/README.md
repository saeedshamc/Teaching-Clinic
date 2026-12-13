# جلسه ۸۳ — Command و MVVM

## اهداف یادگیری
- MVVM pattern (Model-View-ViewModel)
- ICommand برای decoupling
- RelayCommand implementation
- DataContext و binding

## پیش‌نیازها
- جلسهٔ ۸۲

## مدت زمان پیشنهادی
۵۰ دقیقه

---

## ۱. MVVM

```
View (XAML) ←→ ViewModel ←→ Model
     ↑              ↑
  Binding      Commands/Properties
```

- **Model** — data و business logic
- **View** — XAML UI
- **ViewModel** — presentation logic، commands، properties

## ۲. ICommand

```csharp
public interface ICommand
{
    bool CanExecute(object? parameter);
    void Execute(object? parameter);
    event EventHandler? CanExecuteChanged;
}
```

## ۳. RelayCommand

```csharp
public class RelayCommand : ICommand
{
    private readonly Action _execute;
    private readonly Func<bool>? _canExecute;

    public RelayCommand(Action execute, Func<bool>? canExecute = null)
    {
        _execute = execute;
        _canExecute = canExecute;
    }

    public bool CanExecute(object? parameter) => _canExecute?.Invoke() ?? true;
    public void Execute(object? parameter) => _execute();
    public event EventHandler? CanExecuteChanged;
    public void RaiseCanExecuteChanged() => CanExecuteChanged?.Invoke(this, EventArgs.Empty);
}
```

## ۴. ViewModel

```csharp
public class MainViewModel : INotifyPropertyChanged
{
    private int _counter;
    public string Message => $"Counter: {_counter}";

    public ICommand IncrementCommand { get; }

    public MainViewModel()
    {
        IncrementCommand = new RelayCommand(() =>
        {
            _counter++;
            OnPropertyChanged(nameof(Message));
        });
    }

    public event PropertyChangedEventHandler? PropertyChanged;
    protected void OnPropertyChanged(string name) =>
        PropertyChanged?.Invoke(this, new PropertyChangedEventArgs(name));
}
```

## ۵. View (XAML)

```xml
<Window.DataContext>
    <local:MainViewModel/>
</Window.DataContext>

<TextBlock Text="{Binding Message}"/>
<Button Content="Increment" Command="{Binding IncrementCommand}"/>
```

یا در code-behind:
```csharp
DataContext = new MainViewModel();
```

## ۶. CanExecute

```csharp
// Disable button when counter is 0
DecrementCommand = new RelayCommand(
    () => { _counter--; OnPropertyChanged(nameof(Message)); },
    () => _counter > 0);

// Notify when CanExecute changes
((RelayCommand)DecrementCommand).RaiseCanExecuteChanged();
```

## ۷. MVVM Benefits

- Testable — ViewModel بدون UI
- Separation of concerns
- Reusable ViewModels
- Designer-friendly — XAML only

## ۸. Command Parameters

```csharp
public ICommand DeleteCommand { get; }

DeleteCommand = new RelayCommand<Person>(p => Delete(p));

// XAML
<Button Command="{Binding DeleteCommand}" CommandParameter="{Binding SelectedItem}"/>
```

## ۹. Best Practices

- ViewModel = no UI dependencies
- Commands برای user actions
- Properties برای data binding
- `RaiseCanExecuteChanged` برای dynamic enable/disable

## ۱۰. MVVM vs Code-Behind

| MVVM | Code-Behind |
|---|---|
| Testable | Hard to test |
| Separation | Mixed concerns |
| XAML-only designer | Needs code |
| More boilerplate | Simpler for small apps |

## جمع‌بندی
- MVVM = separation of concerns
- ICommand برای decoupling UI از logic
- RelayCommand برای simple commands
- جلسهٔ بعد: MVVM Toolkit
