# جلسه ۸۰ — WPF و XAML

## اهداف یادگیری
- WPF چیست و تفاوت با WinForms
- XAML برای UI definition
- Code-behind با InitializeComponent
- Dependency properties و routed events

## پیش‌نیازها
- جلسهٔ ۷۹ (WinForms)

## مدت زمان پیشنهادی
۵۰ دقیقه

---

## ۱. WPF در برابر WinForms

| Feature | WinForms | WPF |
|---|---|---|
| UI Definition | Code-only یا Designer | XAML (declarative) |
| Rendering | GDI+ | DirectX |
| Data Binding | Limited | Rich |
| Styling | Limited | Styles, Templates, Themes |
| Graphics | Basic | Vector-based, animations |
| Layout | Dock/Anchor | Grid, Canvas, StackPanel |

## ۲. ساختار پروژهٔ WPF

```
MyWpfApp/
├── App.xaml          # Application definition
├── App.xaml.cs       # Code-behind
├── MainWindow.xaml   # Window UI
├── MainWindow.xaml.cs # Code-behind
└── MyWpfApp.csproj
```

## ۳. XAML Basics

```xml
<Window Title="My App" Width="400" Height="300">
    <Grid>
        <StackPanel>
            <TextBlock Text="Hello" FontSize="20"/>
            <Button Content="Click" Width="100"/>
        </StackPanel>
    </Grid>
</Window>
```

## ۴. Panels

```xml
<!-- Grid — most common, rows/columns -->
<Grid>
    <Grid.RowDefinitions>
        <RowDefinition Height="Auto"/>
        <RowDefinition Height="*"/>
    </Grid.RowDefinitions>
    <TextBlock Text="Header" Grid.Row="0"/>
    <Button Content="Body" Grid.Row="1"/>
</Grid>

<!-- StackPanel — sequential -->
<StackPanel Orientation="Horizontal">
    <Button Content="A"/>
    <Button Content="B"/>
</StackPanel>

<!-- Canvas — absolute positioning -->
<Canvas>
    <Ellipse Canvas.Left="50" Canvas.Top="50" Width="100" Height="100" Fill="Red"/>
</Canvas>
```

## ۵. Code-Behind

```csharp
// MainWindow.xaml.cs
public partial class MainWindow : Window
{
    public MainWindow()
    {
        InitializeComponent();   // generates UI from XAML
    }

    private void Button_Click(object sender, RoutedEventArgs e)
    {
        lblResult.Text = "Clicked!";
    }
}
```

## ۶. App.xaml

```xml
<Application x:Class="MyApp.App"
             xmlns="http://schemas.microsoft.com/winfx/2006/xaml/presentation"
             xmlns:x="http://schemas.microsoft.com/winfx/2006/xaml"
             StartupUri="MainWindow.xaml">
    <Application.Resources>
        <!-- Global resources: styles, templates -->
    </Application.Resources>
</Application>
```

## ۷. Dependency Properties

```csharp
// Custom dependency property
public static readonly DependencyProperty TitleProperty =
    DependencyProperty.Register("Title", typeof(string), typeof(MyControl),
        new PropertyMetadata("Default"));

public string Title
{
    get => (string)GetValue(TitleProperty);
    set => SetValue(TitleProperty, value);
}
```

## ۸. Routed Events

```xml
<Button Content="Click" Click="Button_Click"/>
```

```csharp
private void Button_Click(object sender, RoutedEventArgs e)
{
    // sender = button, e = event args
}
```

## ۹. Best Practices

- XAML برای UI، C# برای logic
- `x:Name` برای named elements
- Resources برای reusable styles
- MVVM pattern برای complex apps (جلسات بعد)

## ۱۰. Build

```xml
<Project Sdk="Microsoft.NET.Sdk">
  <PropertyGroup>
    <OutputType>WinExe</OutputType>
    <TargetFramework>net10.0-windows</TargetFramework>
    <UseWPF>true</UseWPF>
  </PropertyGroup>
</Project>
```

## جمع‌بندی
- WPF = XAML-based, DirectX rendering, rich data binding
- Grid برای layout اصلی
- Code-behind برای events
- جلسهٔ بعد: Controls و Panels
