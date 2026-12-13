# پاسخ تمرین‌های جلسه ۱۰۹

1. Model-View-Controller — separation of concerns
2. Controller = logic؛ View = UI؛ Model = data
3. Master layout برای consistent HTML structure
4. `public IActionResult Index() => View();` + .cshtml files
5. `[HttpPost] public IActionResult Create(Product p)`
6. `@await Html.PartialAsync("_Card", model)` + `<a asp-action="...">`
