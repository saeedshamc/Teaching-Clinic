# تمرین‌ها — جلسهٔ ۱۹۵

## آسان

1. به `ArchitectureDiagram` یک سرویس `Monitoring` اضافه کنید و `to_mermaid` را تست کنید.
2. یک endpoint جدید `GET /api/v1/doctors` به `APIDesigner` اضافه کنید.
3. `Dockerfile` برای سرویس `monitoring` (Prometheus) تولید کنید.

## متوسط

4. برای `appointments` یک index ترکیبی `(doctor_id, date_time)` در PostgreSQL schema اضافه کنید و دلیلش را توضیح دهید.
5. یک `APIEndpoint` با pagination (`?page=1&limit=20`) طراحی کنید و response schema آن را بنویسید.
6. برای MongoDB collection `audit_logs` یک TTL index روی `timestamp` تعریف کنید (نگهداری ۹۰ روز).

## سخت

7. یک load balancer config برای Nginx بنویسید که ۲ instance از Django API را پخش کند و health check داشته باشد.
8. برای سیستم notification یک Redis Streams-based queue طراحی کنید (به جای Pub/Sub) و دلیل انتخاب را توضیح دهید.
9. یک disaster recovery plan بنویسید: اگر PostgreSQL از دست برود، چطور restore می‌کنید؟
