# پروژه جلسه ۱۰۱ — Clean API Layer

## صورت پروژه
یک لایهٔ API کامل برای یک اپ فروشگاهی بسازید:
1. `ApiClient` جنریک با `get/post/put/delete`
2. `ProductsApi` با متدهای `list`, `getById`, `create`, `update`, `delete`
3. `CategoriesApi` با متد `list`
4. مدل‌های `Product` و `Category` با `fromJson`/`toJson`
5. یک صفحهٔ UI که محصولات را در GridView نشان دهد و دکمهٔ refresh داشته باشد

## محدودیت‌ها
- فقط `dio` برای HTTP
- UI نباید هیچ ارجاعی به `dio` یا `http` داشته باشد
- خطاها باید به `ApiException` تبدیل شوند
