# جلسه ۱۱۰ — Razor Pages

## اهداف یادگیری
- Razor Pages vs MVC
- PageModel و handlers (OnGet, OnPost)
- Routing با folder structure
- Model binding با [BindProperty]
- Form handling و validation
- Tag Helpers در Razor Pages

## پیش‌نیازها
- جلسهٔ ۱۰۹

## مدت زمان پیشنهادی
۴۰ دقیقه

---

## ۱. Razor Pages چیست؟

Page-based approach — هر page یک جفت `.cshtml` + `.cshtml.cs` دارد:

```
Pages/
├── Index.cshtml          ← UI
├── Index.cshtml.cs       ← Code-behind (PageModel)
├── Products/
│   ├── Index.cshtml
│   └── Index.cshtml.cs
└── Shared/
    └── _Layout.cshtml
```

URL routing از folder structure می‌آید: `/Products/Index` → `Pages/Products/Index.cshtml`

## ۲. PageModel

```csharp
public class IndexModel : PageModel
{
    public string Message { get; set; } = "Hello!";

    public void OnGet() { }              // GET request
    public IActionResult OnPost() { }    // POST request
}
```

## ۳. Page Directive

```html
@page                    <!-- marks as Razor Page -->
@page "{id:int}"         <!-- route parameter -->
@model IndexModel        <!-- strongly typed model -->
```

## ۴. Model Binding

```csharp
[BindProperty]
public Product Product { get; set; } = new();

public IActionResult OnPost()
{
    if (!ModelState.IsValid) return Page();
    // save product
    return RedirectToPage("Index");
}
```

## ۵. Tag Helpers

```html
<a asp-page="/Index">Home</a>
<a asp-page="/Products/Details" asp-route-id="5">Details</a>
<form method="post">
    <input asp-for="Product.Name" />
    <button type="submit">Save</button>
</form>
```

## ۶. Handler Methods

| Handler | HTTP Method |
|---|---|
| `OnGet()` | GET |
| `OnPost()` | POST |
| `OnPut()` | PUT |
| `OnDelete()` | DELETE |
| `OnGetAsync()` | Async GET |

## ۷. Razor Pages vs MVC

| Feature | Razor Pages | MVC |
|---|---|---|
| Structure | Page-based | Controller-based |
| Best for | Simple CRUD | Complex apps |
| Routing | Folder-based | Attribute-based |
| Boilerplate | Less | More |

## ۸. Best Practices

- Razor Pages برای CRUD ساده
- PageModel برای logic
- [BindProperty] برای form binding
- Tag Helpers برای type-safe HTML
- ModelState validation

## ۹. پروژهٔ این جلسه

- Products list با Index/Details/Create pages
- Form validation
- Navigation با Tag Helpers

## جمع‌بندی
- Razor Pages = page-based approach
- PageModel + handlers
- [BindProperty] برای binding
- Folder structure = routing
- جلسهٔ بعد: Web API
