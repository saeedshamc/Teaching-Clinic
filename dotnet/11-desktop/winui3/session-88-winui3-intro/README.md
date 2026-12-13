# جلسه ۸۸ — WinUI 3 مقدمه

## اهداف یادگیری
- WinUI 3 چیست و تفاوت با WPF
- Windows App SDK
- ساختار پروژهٔ WinUI 3
- XAML مشابه WPF ولی controls متفاوت

## پیش‌نیازها
- جلسهٔ ۸۷ (WPF)

## مدت زمان پیشنهادی
۵۰ دقیقه

---

## ⚠️ محدودیت سیستم‌عامل

WinUI 3 **فقط روی Windows 10/11** اجرا می‌شود و نیاز به **Windows App SDK** دارد.

```bash
# نصب Windows App SDK
# از Microsoft Store یا dotnet workload
```

## ۱. WinUI 3 در برابر WPF

| Feature | WPF | WinUI 3 |
|---|---|---|
| Framework | .NET (Windows-only) | Windows App SDK |
| Controls | WPF controls | WinUI controls (Fluent) |
| Styling | Styles/Templates | Mica, Acrylic, Reveal |
| Distribution | .exe | MSIX package |
| Future | Maintenance | Active development |

## ۲. ساختار پروژه

```
MyWinUIApp/
├── App.xaml          # Application
├── App.xaml.cs       # Code-behind
├── MainWindow.xaml   # Window UI
├── MainWindow.xaml.cs
├── Package.appxmanifest  # MSIX manifest
└── MyWinUIApp.csproj
```

## ۳. csproj

```xml
<Project Sdk="Microsoft.NET.Sdk">
  <PropertyGroup>
    <OutputType>WinExe</OutputType>
    <TargetFramework>net10.0-windows10.0.19041.0</TargetFramework>
    <TargetPlatformMinVersion>10.0.17763.0</TargetPlatformMinVersion>
    <UseWinUI>true</UseWinUI>
    <WindowsPackageType>None</WindowsPackageType>
  </PropertyGroup>
</Project>
```

## ۴. App.xaml

```xml
<Application x:Class="MyApp.App" ...>
    <Application.Resources>
        <ResourceDictionary>
            <ResourceDictionary.MergedDictionaries>
                <XamlControlsResources xmlns="using:Microsoft.UI.Xaml.Controls" />
            </ResourceDictionary.MergedDictionaries>
        </ResourceDictionary>
    </Application.Resources>
</Application>
```

## ۵. App.xaml.cs

```csharp
public partial class App : Application
{
    private Window? _window;

    protected override void OnLaunched(LaunchActivatedEventArgs args)
    {
        _window = new MainWindow();
        _window.Activate();
    }
}
```

## ۶. MainWindow.xaml

```xml
<Window x:Class="MyApp.MainWindow" Title="My App">
    <Grid>
        <StackPanel HorizontalAlignment="Center" VerticalAlignment="Center">
            <TextBlock Text="Hello WinUI 3!" FontSize="28"/>
            <Button Content="Click" Click="Button_Click"/>
        </StackPanel>
    </Grid>
</Window>
```

## ۷. Controls

WinUI 3 controls مشابه WPF ولی با Fluent Design:

```xml
<Button Content="Click"/>
<TextBox PlaceholderText="Enter text"/>
<ComboBox>
    <ComboBoxItem Content="Item 1"/>
</ComboBox>
<ListView ItemsSource="{Binding Items}">
    <ListView.ItemTemplate>
        <DataTemplate>
            <TextBlock Text="{Binding Name}"/>
        </DataTemplate>
    </ListView.ItemTemplate>
</ListView>
```

## ۸. Navigation

```xml
<NavigationView>
    <NavigationView.MenuItems>
        <NavigationViewItem Content="Home" Icon="Home"/>
        <NavigationViewItem Content="Settings" Icon="Setting"/>
    </NavigationView.MenuItems>
    <Frame x:Name="ContentFrame"/>
</NavigationView>
```

## ۹. WinUI vs WPF —

| Scenario | Recommendation |
|---|---|
| New Windows app | WinUI 3 |
| Existing WPF app | Stay with WPF |
| Cross-platform | MAUI یا Blazor |
| Modern Fluent UI | WinUI 3 |

## ۱۰. Best Practices

- Windows App SDK latest version
- MSIX packaging برای distribution
- WinUI controls برای modern look
- MVVM pattern برای complex apps

## جمع‌بندی
- WinUI 3 = modern Windows desktop
- Windows App SDK required
- Fluent Design controls
- MSIX packaging
- جلسهٔ بعد: WinUI MVVM و Navigation
