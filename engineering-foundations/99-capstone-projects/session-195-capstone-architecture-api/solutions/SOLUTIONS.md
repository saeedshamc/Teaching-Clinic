# راه‌حل تمرین‌ها — جلسهٔ ۱۹۵

## آسان

### ۱. افزودن سرویس Monitoring

```python
arch.add_service(Service("Prometheus", ServiceType.FRONTEND, "Prometheus", 9090, "Metrics"))
arch.add_service(Service("Grafana", ServiceType.FRONTEND, "Grafana", 3002, "Dashboards"))
```

### ۲. Endpoint پزشکان

```python
APIEndpoint("GET", "/api/v1/doctors", "List doctors", auth_required=True,
           response_schema={"type": "array", "items": {"$ref": "#/components/schemas/Doctor"}}),
APIEndpoint("POST", "/api/v1/doctors", "Create doctor", auth_required=True,
           request_body={"$ref": "#/components/schemas/DoctorCreate"}, status_codes=[201]),
APIEndpoint("GET", "/api/v1/doctors/{id}", "Get doctor by ID", auth_required=True),
```

### ۳. Dockerfile Prometheus

```dockerfile
FROM prom/prometheus:latest
COPY prometheus.yml /etc/prometheus/prometheus.yml
EXPOSE 9090
CMD ["--config.file=/etc/prometheus/prometheus.yml", "--storage.tsdb.path=/prometheus"]
```

## متوسط

### ۴. Index ترکیبی

```sql
CREATE INDEX idx_appointments_doctor_date ON appointments(doctor_id, date_time);
```

**دلیل:** کوئری «نوبت‌های دکتر X در تاریخ Y» با این index سریع می‌شود. ترتیب ستون‌ها مهم است: `doctor_id` (low cardinality) اول، `date_time` (high cardinality) دوم — چون range query روی `date_time` است.

### ۵. Pagination endpoint

```python
APIEndpoint("GET", "/api/v1/patients", "List patients", auth_required=True,
           response_schema={
               "type": "object",
               "properties": {
                   "count": {"type": "integer"},
                   "next": {"type": "string", "format": "uri"},
                   "previous": {"type": "string", "format": "uri"},
                   "results": {"type": "array", "items": {"$ref": "#/components/schemas/Patient"}}
               }
           })
```

### ۶. TTL index برای audit_logs

```javascript
db.audit_logs.createIndex(
  { timestamp: 1 },
  { expireAfterSeconds: 7776000 }  // 90 days
)
```

## سخت

### ۷. Nginx load balancer

```nginx
upstream django_api {
    server api1:8000 weight=5;
    server api2:8000 weight=5;
    server api3:8000 backup;

    # Health check (requires nginx-plus or third-party module)
    # For open-source: use passive health checks
}

location /api/v1/ {
    proxy_pass http://django_api;
    proxy_next_upstream error timeout http_500 http_502 http_503;
    proxy_next_upstream_tries 3;
}
```

### ۸. Redis Streams برای notifications

```python
# Producer
redis.xadd("notifications:stream", {
    "user_id": str(user.id),
    "type": "appointment_reminder",
    "title": "Appointment Tomorrow",
    "message": "You have an appointment tomorrow at 10:00 AM",
    "created_at": datetime.utcnow().isoformat()
})

# Consumer group
group = redis.xgroup_create("notifications:stream", "workers", id="0", mkstream=True)
messages = redis.xreadgroup("workers", "worker1", {"notifications:stream": ">"}, count=10)
```

**دلیل Streams به جای Pub/Sub:** Pub/Sub fire-and-forget است؛ اگر consumer آفلاین باشد پیام‌ها از دست می‌روند. Streams پیام‌ها را persist می‌کنند و consumer group می‌تواند پیام‌های از دست رفته را replay کند.

### ۹. Disaster Recovery Plan

```
1. Automated backups: PostgreSQL pg_dump + MongoDB mongodump + Redis RDB (daily)
2. Offsite storage: S3 bucket یا سرور جداگانه
3. Recovery time objective (RTO): 4 ساعت
4. Recovery point objective (RPO): 24 ساعت
5. Restore procedure:
   - pg_restore به PostgreSQL جدید
   - mongorestore به MongoDB جدید
   - Redis: فقط cache است → rebuild خودکار
6. Failover: DNS switch به instance دوم (blue-green)
```
