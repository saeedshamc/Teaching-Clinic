# تمرین‌ها — جلسهٔ ۱۱۲

## آسان
1. `AppointmentViewSet` را برای `date` filtering هم extend کنید — `?scheduled_at__date=2025-01-01`.
2. `PatientSerializer` را برای `appointments` nested serializer هم اضافه کنید.

## متوسط
3. `permissions_classes` را اضافه کنید — `IsAuthenticatedOrReadOnly`.
4. `throttling_classes` را اضافه کنید — `UserRateThrottle`.

## سخت
5. `drf-spectacular` را نصب و OpenAPI schema generate کنید — `/api/schema/`.
6. `django-filter` custom filter بنویسید — `AgeRangeFilter`.
