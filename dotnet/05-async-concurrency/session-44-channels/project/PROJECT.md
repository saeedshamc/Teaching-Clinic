# پروژهٔ جلسه ۴۴ — Pipeline پردازش داده

- `DataPipeline`: سه stage — Ingest, Transform, Output
- هر stage با Channel جدا
- Bounded channels برای backpressure
- CancellationToken پشتیبانی شود
- آمار: چند آیتم در هر stage
