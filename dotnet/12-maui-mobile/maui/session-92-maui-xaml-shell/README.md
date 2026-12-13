# جلسه ۹۲ — XAML و Shell Navigation در MAUI

## اهداف یادگیری
- XAML در MAUI — تفاوت با WPF
- Shell architecture: TabBar, Flyout, Navigation
- Route-based navigation
- FlyoutItem و ShellContent
- Resources و Styles سراسری

## پیش‌نیازها
- جلسهٔ ۹۱

## مدت زمان پیشنهادی
۴۵ دقیقه

---

## ۱. XAML در MAUI

```xml
<ContentPage xmlns="http://schemas.microsoft.com/dotnet/2021/maui"
             x:Class="MyApp.MainPage"
             Title="Home">
    <VerticalStackLayout Padding="20" Spacing="10">
        <Label Text="Hello" FontSize="24"/>
        <Button Text="Click" Clicked="OnClick"/>
    </VerticalStackLayout>
</ContentPage>
```

namespace مaui: `http://schemas.microsoft.com/dotnet/2021/maui`

## ۲. Shell — ناوبری اصلی

Shell سه نوع navigation ارائه می‌دهد:

```
Shell
├── TabBar          # تب‌های پایین صفحه (mobile)
├── FlyoutItemList  # منوی کشویی
└── ShellContent     # صفحات
```

## ۳. TabBar — تب‌های پایین

```xml
<TabBar>
    <ShellContent Title="Home" Route="HomePage"
                   ContentTemplate="{DataTemplate local:HomePage}"/>
    <ShellContent Title="Settings" Route="SettingsPage"
                   ContentTemplate="{DataTemplate local:SettingsPage}"/>
</TabBar>
```

## ۴. Flyout — منوی کناری

```xml
<Shell.FlyoutItemList>
    <FlyoutItem Title="Home" Route="HomePage">
        <ShellContent ContentTemplate="{DataTemplate local:HomePage}"/>
    </FlyoutItem>
    <FlyoutItem Title="About" Route="AboutPage">
        <ShellContent ContentTemplate="{DataTemplate local:AboutPage}"/>
    </FlyoutItem>
</Shell.FlyoutItemList>
```

## ۵. Navigation با Route

```csharp
// رفتن به صفحه
await Shell.Current.GoToAsync("DetailsPage");

// رفتن به تب خاص
await Shell.Current.GoToAsync("//SettingsPage");

// برگشت
await Shell.Current.GoToAsync("..");
```

Routeها در AppShell تعریف می‌شوند — `//` یعنی absolute route.

## ۶. Passing Parameters

```csharp
// Navigate with parameter
await Shell.Current.GoToAsync($"DetailsPage?id={id}");

// دریافت در صفحه
[QueryProperty(nameof(ItemId), "id")]
public string ItemId { get; set; }
```

## ۷. Resources و Styles

```xml
<!-- Resources/Styles/Colors.xaml -->
<Color x:Key="Primary">#512BD4</Color>

<!-- App.xaml -->
<Application.Resources>
    <ResourceDictionary>
        <ResourceDictionary.MergedDictionaries>
            <ResourceDictionary Source="Resources/Styles/Colors.xaml"/>
        </ResourceDictionary.MergedDictionaries>
    </ResourceDictionary>
</Application.Resources>
```

```xml
<Style TargetType="Button">
    <Setter Property="BackgroundColor" Value="{StaticResource Primary}"/>
</Style>
```

## ۸. FlyoutHeader

```xml
<Shell.FlyoutHeader>
    <Grid HeightRequest="80" BackgroundColor="#512BD4">
        <Label Text="My App" TextColor="White" FontSize="20"/>
    </Grid>
</Shell.FlyoutHeader>
```

## ۹. Shell Properties

| Property | کاربرد |
|---|---|
| `FlyoutBehavior` | Always / Disabled / Locked |
| `TabBarIsVisible` | نمایش/مخفی تب‌ها |
| `Title` | عنوان app |
| `CurrentItem` | آیتم فعلی |

## ۱۰. Best Practices

- Shell برای appهای استاندارد — navigation built-in
- Routeها را معنادار نام‌گذاری کنید
- Resources سراسری برای theme
- `//` برای absolute navigation
- جلسهٔ بعد: Layout و کنترل‌ها

## جمع‌بندی
- Shell = navigation framework
- TabBar + Flyout + ShellContent
- Route-based navigation با GoToAsync
- Resources/Styles سراسری
