# جلسه ۱۰۹ — ASP.NET Core MVC

## اهداف یادگیری
- MVC pattern در ASP.NET Core
- Controllers و Actions
- Views با Razor (.cshtml)
- Layouts و Partial Views
- Model binding و ViewData/ViewBag
- Tag Helpers

## پیش‌نیازها
- جلسهٔ ۱۰۸

## مدت زمان پیشنهادی
۴۵ دقیقه

---

## ۱. MVC Pattern

```
Model → Business logic, data
View → UI (Razor .cshtml)
Controller → Handles requests, returns views
```

## ۲. Controller

```csharp
public class HomeController : Controller
{
    public IActionResult Index() => View();
    public IActionResult About() => View();
    public IActionResult Contact() => View();
}
```

## ۳. Views — Razor (.cshtml)

```html
@{
    ViewData["Title"] = "Home Page";
}
<div class="text-center">
    <h1>Welcome</h1>
    <p>This is the home page.</p>
</div>
```

## ۴. Layout — _Layout.cshtml

```html
<!DOCTYPE html>
<html>
<head>
    <title>@ViewData["Title"]</title>
</head>
<body>
    <nav><!-- navigation --></nav>
    @RenderBody()    <!-- page content -->
    <footer><!-- footer --></footer>
</body>
</html>
```

`_ViewStart.cshtml` sets default layout:
```csharp
@{ Layout = "_Layout"; }
```

## ۵. Model Binding

```csharp
// GET — query string
public IActionResult Search(string q) { ... }

// POST — form data
[HttpPost]
public IActionResult Create(Product product) { ... }
```

## ۶. ViewData vs ViewBag vs Model

| Method | Type | Use |
|---|---|---|
| `ViewData["key"]` | Dictionary | Simple data |
| `ViewBag.Name` | Dynamic | Simple data |
| `View(model)` | Strongly typed | Complex data |

```csharp
public IActionResult Details(int id)
{
    var product = GetProduct(id);
    return View(product);  // strongly typed
}
```

```html
@model Product
<h1>@Model.Name</h1>
<p>@Model.Price.ToString("C")</p>
```

## ۷. Tag Helpers

```html
<!-- Instead of <a href="/Home/About"> -->
<a asp-controller="Home" asp-action="About">About</a>

<!-- Form -->
<form asp-controller="Products" asp-action="Create" method="post">
    <input asp-for="Name" />
    <button type="submit">Save</button>
</form>
```

## ۸. Partial Views

```html
<!-- _ProductCard.cshtml -->
@model Product
<div class="card">
    <h3>@Model.Name</h3>
    <p>@Model.Price.ToString("C")</p>
</div>

<!-- In main view -->
@await Html.PartialAsync("_ProductCard", product)
```

## ۹. Routing

```csharp
app.MapControllerRoute(
    name: "default",
    pattern: "{controller=Home}/{action=Index}/{id?}");
```

URL: `/Home/About` → HomeController.About()

## ۱۰. Best Practices

- Controllers برای HTML pages
- Models برای data
- Views برای UI
- Layouts برای consistent design
- Tag Helpers برای type-safe HTML
- Partial Views برای reusable UI
- جلسهٔ بعد: Razor Pages
