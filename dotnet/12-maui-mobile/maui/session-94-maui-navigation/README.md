# جلسه ۹۴ — Navigation پیشرفته در MAUI

## اهداف یادگیری
- Shell navigation: TabBar، Flyout، Stack
- Route-based navigation با GoToAsync
- Passing parameters با QueryProperty
- Routing.RegisterRoute برای صفحات detail
- Absolute (`//`) و relative navigation
- Modal pages

## پیش‌نیازها
- جلسهٔ ۹۳

## مدت زمان پیشنهادی
۴۵ دقیقه

---

## ۱. انواع Navigation در Shell

| Type | کاربرد |
|---|---|
| TabBar | تب‌های اصلی پایین صفحه |
| Flyout | منوی کناری |
| Stack | push/pop صفحات |

## ۲. GoToAsync

```csharp
// Absolute — از root
await Shell.Current.GoToAsync("//ProfilePage");

// Relative — push صفحه جدید
await Shell.Current.GoToAsync("ProductDetailPage");

// برگشت
await Shell.Current.GoToAsync("..");
```

## ۳. Route Registration

صفحات detail که در TabBar/Flyout نیستند باید register شوند:

```csharp
public AppShell()
{
    InitializeComponent();
    Routing.RegisterRoute("ProductDetailPage", typeof(ProductDetailPage));
}
```

## ۴. Passing Parameters

```csharp
// Navigate
await Shell.Current.GoToAsync($"ProductDetailPage?id={product.Id}");

// Receive
[QueryProperty(nameof(ItemId), "id")]
public string ItemId { get; set; }
```

`QueryProperty` به‌صورت attribute روی property — خودکار ست می‌شود.

## ۵. مثال کامل

```csharp
// ProductsPage — لیست
private async void OnSelect(object? sender, SelectionChangedEventArgs e)
{
    if (e.CurrentSelection.FirstOrDefault() is Product p)
        await Shell.Current.GoToAsync($"ProductDetailPage?id={p.Id}");
}

// ProductDetailPage — دریافت
[QueryProperty(nameof(ItemId), "id")]
public string ItemId { get; set; } = "";

protected override void OnAppearing()
{
    base.OnAppearing();
    // load data based on ItemId
}
```

## ۶. Modal Navigation

```csharp
// نمایش modal
await Shell.Current.GoToAsync("ModalPage");

// بستن modal
await Shell.Current.GoToAsync("..");
```

یا با PresentationMode:

```xml
<ShellContent ... Shell.PresentationMode="Modal"/>
```

## ۷. Navigation Stack

```
Home → Products → ProductDetail → Reviews
     ↑ back ↑
```

هر `GoToAsync` یک صفحه push می‌کند — `..` برمی‌گردد.

## ۸. Best Practices

- Routeها را معنادار نام‌گذاری کنید
- Detail pages را با `Routing.RegisterRoute` ثبت کنید
- `//` برای absolute navigation به تب‌ها
- QueryProperty برای passing data
- Back button را handle کنید (`OnBackButtonPressed`)

## ۹. OnBackButtonPressed

```csharp
protected override bool OnBackButtonPressed()
{
    // custom logic
    return base.OnBackButtonPressed();
}
```

## جمع‌بندی
- Shell = navigation framework
- TabBar + Flyout + Stack
- GoToAsync برای navigation
- QueryProperty برای parameters
- Routing.RegisterRoute برای detail pages
- جلسهٔ بعد: Data Binding و MVVM
