# جلسه ۸۲ — WPF Data Binding

## اهداف یادگیری
- {Binding} syntax
- One-way و Two-way binding
- ObservableCollection و INotifyPropertyChanged
- DataContext
- Master-detail binding

## پیش‌نیازها
- جلسهٔ ۸۱

## مدت زمان پیشنهادی
۵۰ دقیقه

---

## ۱. Binding Syntax

```xml
<!-- One-way: source → target -->
<TextBlock Text="{Binding Name}"/>

<!-- Two-way: source ↔ target -->
<TextBox Text="{Binding Name, Mode=TwoWay}"/>

<!-- One-time -->
<TextBlock Text="{Binding Name, Mode=OneTime}"/>

<!-- With StringFormat -->
<TextBlock Text="{Binding Age, StringFormat='Age: {0}'}"/>
```

## ۲. DataContext

```xml
<Window.DataContext>
    <local:PersonViewModel/>
</Window.DataContext>
```

```csharp
// یا در code
public MainWindow()
{
    InitializeComponent();
    DataContext = new PersonViewModel();
}
```

## ۳. ObservableCollection

```csharp
// Observable collection — UI auto-updates
public ObservableCollection<Person> People { get; } = new();

// Add/remove auto-notifies UI
People.Add(new Person { Name = "Ali" });
```

## ۴. INotifyPropertyChanged

```csharp
public class Person : INotifyPropertyChanged
{
    private string _name = "";
    public string Name
    {
        get => _name;
        set { _name = value; OnPropertyChanged(nameof(Name)); }
    }

    public event PropertyChangedEventHandler? PropertyChanged;
    protected void OnPropertyChanged(string name) =>
        PropertyChanged?.Invoke(this, new PropertyChangedEventArgs(name));
}
```

## ۵. Binding Modes

| Mode | Direction | Use Case |
|---|---|---|
| OneWay | Source → Target | Display data |
| TwoWay | Source ↔ Target | Editable forms |
| OneTime | Source → Target (once) | Static data |
| OneWayToSource | Target → Source | Rare |

## ۶. Master-Detail Binding

```xml
<!-- Master: list -->
<ListBox ItemsSource="{Binding People}" DisplayMemberPath="Name"/>

<!-- Detail: selected item -->
<TextBlock Text="{Binding SelectedPerson.Name}"/>
```

## ۷. Value Converters

```csharp
public class BoolToVisibilityConverter : IValueConverter
{
    public object Convert(object value, Type targetType, object parameter, CultureInfo culture) =>
        (bool)value ? Visibility.Visible : Visibility.Collapsed;

    public object ConvertBack(object value, Type targetType, object parameter, CultureInfo culture) =>
        (Visibility)value == Visibility.Visible;
}
```

```xml
<Window.Resources>
    <local:BoolToVisibilityConverter x:Key="BoolToVis"/>
</Window.Resources>
<TextBlock Visibility="{Binding IsVisible, Converter={StaticResource BoolToVis}}"/>
```

## ۸. Best Practices

- `ObservableCollection` برای lists
- `INotifyPropertyChanged` برای properties
- `DataContext` برای binding context
- `Mode=TwoWay` برای editable fields
- Converters برای type transformations

## جمع‌بندی
- {Binding} برای declarative data binding
- ObservableCollection + INotifyPropertyChanged
- DataContext برای context
- Value converters برای transformations
- جلسهٔ بعد: Command و MVVM
