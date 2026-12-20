# پروژه: Observable API

یک API با observability کامل بسازید:
- OpenTelemetry traces + metrics + logging
- حداقل ۳ custom metric (counter, histogram, gauge)
- Custom ActivitySource برای business logic
- Health checks (live/ready)
- README با توضیح signals و نحوهٔ مشاهده در Jaeger/Prometheus

## معیار موفقیت
- `dotnet build` موفق
- `dotnet run` و `/health` کار کند
- Console exporter traces را چاپ کند
