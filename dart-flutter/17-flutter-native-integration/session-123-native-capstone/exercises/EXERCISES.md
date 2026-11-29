# تمرین‌های جلسه ۱۲۳ — Native Capstone

## آسان
1. `report.id` را با `uuid` package تولید کنید.
2. `report.createdAt` را در UI با فرمت کامل نمایش دهید.

## متوسط
3. گزارش‌ها را در `shared_preferences` ذخیره کنید تا بعد از restart باقی بمانند.
4. `Geolocator.getPositionStream` را برای live location در `NewReportPage` اضافه کنید.

## سخت
5. `camera` package را برای live preview در `NewReportPage` جایگزین `image_picker` کنید.
6. یک `MethodChannel` سفارشی برای `getDeviceBattery` اضافه کنید.
7. گزارش‌ها را با `google_maps_flutter` در یک نقشهٔ واحد با همهٔ markerها نشان دهید.
