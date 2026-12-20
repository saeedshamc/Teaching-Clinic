# تمرین‌های Capstone — وب API

## آسان
۱. endpoint `GET /api/patients/search?name=...` اضافه کنید.
۲. `appsettings.Production.json` با connection string متفاوت اضافه کنید.

## متوسط
۳. Pagination اضافه کنید: `?page=1&pageSize=10`.
۴. یک `Doctor` entity و relationship با Patient اضافه کنید.

## سخت
۵. Repository pattern را پیاده کنید و DbContext را از Program.cs جدا کنید.
۶. Authentication با JWT اضافه کنید و endpointها را protect کنید.
۷. Integration tests با WebApplicationFactory بنویسید.
