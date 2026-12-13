# جلسه ۸۹ — WinUI 3 MVVM و Navigation

## اهداف یادگیری
- MVVM در WinUI 3
- CommunityToolkit.Mvvm برای WinUI
- NavigationView و Frame navigation
- Dependency injection در WinUI

## پیش‌نیازها
- جلسهٔ ۸۸

## مدت زمان پیشنهادی
۴۵ دقیقه

---

## ۱. MVVM در WinUI 3

WinUI 3 از `{Binding}` و `x:Bind` پشتیبانی می‌کند — MVVM pattern مشابه WPF.

```xml
<TextBlock Text="{Binding Message}"/>
<Button Command="{Binding SaveCommand}"/>
```

## ۲. CommunityToolkit.Mvvm برای WinUI

```bash
dotnet add package CommunityToolkit.Mvvm
```

```csharp
public partial class MainViewModel : ObservableObject
{
    [ObservableProperty]
    private string _message = "Hello";

    [RelayCommand]
    private void Save() { /* ... */ }
}
```

## ۳. NavigationView

```xml
<NavigationView x:Name="NavView" SelectionChanged="NavView_SelectionChanged">
    <NavigationView.MenuItems>
        <NavigationViewItem Content="Home" Tag="HomePage"/>
        <NavigationViewItem Content="Settings" Tag="SettingsPage"/>
    </NavigationView.MenuItems>
    <Frame x:Name="ContentFrame"/>
</NavigationView>
```

```csharp
private void NavView_SelectionChanged(NavigationView sender, NavigationViewSelectionChangedEventArgs args)
{
    if (args.SelectedItem is NavigationViewItem item && item.Tag is string page)
    {
        ContentFrame.Navigate(typeof(MainWindow).Assembly.GetType($"MyApp.{page}"));
    }
}
```

## ۴. Frame Navigation

```csharp
// Navigate to page
ContentFrame.Navigate(typeof(HomePage));

// Navigate with parameter
ContentFrame.Navigate(typeof(DetailsPage), itemId);
```

## ۵. Dependency Injection

```csharp
// Program.cs یا App.xaml.cs
var services = new ServiceCollection()
    .AddSingleton<MainViewModel>()
    .AddTransient<HomePage>()
    .BuildServiceProvider();

// Resolve in page
var vm = services.GetRequiredService<MainViewModel>();
DataContext = vm;
```

## ۶. Page DataContext

```xml
<Page
    x:Class="MyApp.HomePage"
    xmlns="..."
    xmlns:x="...">
    <Page.DataContext>
        <local:HomeViewModel/>
    </Page.DataContext>
    <StackPanel>
        <TextBlock Text="{Binding Title}"/>
    </StackPanel>
</Page>
```

## ۷. Best Practices

- MVVM برای testable code
- CommunityToolkit.Mvvm برای less boilerplate
- NavigationView برای app navigation
- DI برای service management
- `x:Bind` برای compiled bindings (faster)

## ۸. x:Bind در برابر {Binding}

| Feature | {Binding} | x:Bind |
|---|---|---|
| Performance | Runtime reflection | Compile-time |
| Type safety | No | Yes |
| Modes | OneWay, TwoWay, etc. | OneTime, OneWay, TwoWay |
| Use case | Dynamic data | Static typed data |

## ۹. Example: Complete MVVM Page

```xml
<Page.DataContext>
    <local:HomeViewModel/>
</Page.DataContext>
<StackPanel>
    <TextBlock Text="{Binding WelcomeMessage}" FontSize="24"/>
    <Button Content="Click" Command="{Binding ClickCommand}"/>
</StackPanel>
```

```csharp
public partial class HomeViewModel : ObservableObject
{
    [ObservableProperty]
    private string _welcomeMessage = "Welcome!";

    [RelayCommand]
    private void Click() => WelcomeMessage = "Clicked!";
}
```

## ۱۰. Navigation Pattern

```
MainWindow
  └── NavigationView
        ├── MenuItems (Home, Settings, About)
        └── Frame → Pages
              ├── HomePage
              ├── SettingsPage
              └── AboutPage
```

## جمع‌بندی
- MVVM برای WinUI 3 apps
- CommunityToolkit.Mvvm برای boilerplate
- NavigationView برای navigation
- DI برای services
- جلسهٔ بعد: MSIX Packaging
