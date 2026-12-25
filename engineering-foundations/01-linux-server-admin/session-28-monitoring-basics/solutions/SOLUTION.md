# راه‌حل تمرین‌های جلسهٔ ۲۸

## آسان
```bash
cd src && python -m pytest test_promql_check.py -v   # 4 passed
echo 'rate(http_requests_total[5m])' | python promql_check.py
```

## متوسط
```bash
cd src && docker compose up -d
# Grafana: http://localhost:3000 (admin/admin)
# Prometheus: http://localhost:9090
bash backup-lab.sh   # در ef-vm
```

## سخت
```yaml
# rules.yml
- alert: HighMemory
  expr: (1 - node_memory_MemAvailable_bytes/node_memory_MemTotal_bytes) > 0.9
  for: 5m
```
