# جلسه ۹۵ — Data Binding و MVVM در MAUI

## اهداف یادگیری
- One-way و Two-way binding
- INotifyPropertyChanged و ObservableObject
- CommunityToolkit.Mvvm
- ObservableCollection برای لیست‌ها
- Dependency Injection در MAUI
- StringFormat و Converter

## پیش‌نیازها
- جلسهٔ ۹۴

## مدت زمان پیشنهادی
۵۰ دقیقه

---

## ۱. Binding در MAUI

```xml
<Label Text="{Binding Title}"/>
<Entry Text="{Binding Name}"/>
<CollectionView ItemsSource="{Binding Products}">
```

## ۲. One-way vs Two-way

| Mode | جهت | مثال |
|---|---|---|
| OneWay | Source → Target | Label Text |
| TwoWay | Source ↔ Target | Entry Text |
| OneTime | یک‌بار | Static data |

## ۳. INotifyPropertyChanged

```csharp
public class MyViewModel : INotifyPropertyChanged
{
    private string _name = "";
    public string Name
    {
        get => _name;
        set { _name = value; OnPropertyChanged(); }
    }
    public event PropertyChangedEventHandler? PropertyChanged;
    protected void OnPropertyChanged([CallerMemberName] string? name = null)
        => PropertyChanged?.Invoke(this, new PropertyChangedEventArgs(name));
}
```

## ۴. CommunityToolkit.Mvvm — Source Generators

```bash
dotnet add package CommunityToolkit.Mvvm
```

```csharp
public partial class MyViewModel : ObservableObject
{
    [ObservableProperty]
    private string _name = "";

    [ObservableProperty]
    private string _searchText = "";

    partial void OnSearchTextChanged(string value) => ApplyFilter();
}
```

کم‌کدتر و type-safe.

## ۵. ObservableCollection

```csharp
public ObservableCollection<Product> Products { get; } = new();
// هر Add/Remove خودکار UI را update می‌کند
```

## ۶. Dependency Injection در MAUI

```csharp
// MauiProgram.cs
builder.Services.AddSingleton<ProductService>();
builder.Services.AddTransient<MainViewModel>();

// Page constructor
public ProductsPage(ProductService service)
{
    InitializeComponent();
    BindingContext = new ProductsViewModel(service);
}
```

MAUI از `Microsoft.Extensions.DependencyInjection` استفاده می‌کند.

## ۷. StringFormat در Binding

```xml
<Label Text="{Binding Price, StringFormat='${0:F2}'}"/>
<Label Text="{Binding Date, StringFormat='{0:yyyy-MM-dd}'}"/>
```

## ۸. ValueConverter

```csharp
public class BoolToColorConverter : IValueConverter
{
    public object Convert(object value, ...) => (bool)value ? Colors.Green : Colors.Red;
    public object ConvertBack(object value, ...) => throw new NotImplementedException();
}
```

```xml
<Label TextColor="{Binding IsActive, Converter={StaticResource BoolToColor}}"/>
```

## ۹. مثال کامل — MVVM در MAUI

```xml
<Entry Text="{Binding SearchText}" Placeholder="Search..."/>
<CollectionView ItemsSource="{Binding FilteredProducts}">
    <DataTemplate>
        <Label Text="{Binding Name}"/>
    </DataTemplate>
</CollectionView>
```

```csharp
public partial class ProductsViewModel : ObservableObject
{
    [ObservableProperty] private string _searchText = "";
    public ObservableCollection<Product> FilteredProducts { get; } = new();

    partial void OnSearchTextChanged(string value) => ApplyFilter();

    private void ApplyFilter() { /* filter logic */ }
}
```

## ۱۰. Best Practices

- ViewModel را جدا از Page نگه دارید
- CommunityToolkit.Mvvm برای boilerplate کمتر
- ObservableCollection برای لیست‌های dynamic
- DI برای service injection
- Converter برای type conversion در XAML
- جلسهٔ بعد: MAUI Essentials
