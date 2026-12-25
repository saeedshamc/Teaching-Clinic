# جلسهٔ ۲۸ — Monitoring Basics: Prometheus + node_exporter + Grafana

## اهداف یادگیری
- metrics monitoring concepts: scrape، time-series، labels
- Prometheus: PromQL basics، alerting intro
- node_exporter برای system metrics
- Grafana dashboards و provisioning

## پیش‌نیازها
- جلسه‌های ۱۳ (processes)، ۱۸ (disk)، ۱۹ (network)

## مدت پیشنهادی: ۷۵ دقیقه

## مبحث ۱ — Metrics vs Logs vs Traces

| | Metrics | Logs | Traces |
|---|---|---|---|
| چیست | اعداد aggregate | discrete events | request lifecycle |
| cardinality | کم | زیاد | متوسط |
| retention | بلند (months) | متوسط | کوتاه |
| مثال | CPU%, request rate | "error at 10:00" | span tree |

این جلسه روی **metrics** تمرکز دارد.

## مبحث ۲ — Prometheus architecture

```
targets (node_exporter, app /metrics) → Prometheus scrapes → TSDB → query (PromQL) → Grafana
```

- **scrape** = Prometheus هر ۱۵s به `/metrics` هر target GET می‌زند
- **TSDB** = time-series database
- **PromQL** = query language

## مبحث ۳ — node_exporter

exporter که hardware/OS metrics می‌دهد: CPU, memory, disk, network, filesystem.

```yaml
# docker-compose service — see src/docker-compose.yml
node-exporter:
  image: prom/node-exporter:v1.9.0
  volumes: [/proc, /sys, /]
  command: [--path.procfs=/host/proc, --path.sysfs=/host/sys, --path.rootfs=/rootfs]
```

metrics مهم: `node_cpu_seconds_total`، `node_memory_MemAvailable_bytes`، `node_filesystem_avail_bytes`، `node_network_receive_bytes_total`.

## مبحث ۴ — Prometheus config

`src/prometheus/prometheus.yml`:

```yaml
global:
  scrape_interval: 15s
scrape_configs:
  - job_name: 'node'
    static_configs:
      - targets: ['node-exporter:9100']
  - job_name: 'ef-app'
    metrics_path: /metrics
    static_configs:
      - targets: ['host.docker.internal:8080']
```

## مبحث ۵ — PromQL basics

```promql
# CPU usage %
100 - (avg by(instance) (rate(node_cpu_seconds_total{mode="idle"}[5m])) * 100)

# Memory available
node_memory_MemAvailable_bytes / node_memory_MemTotal_bytes

# Disk usage %
(1 - node_filesystem_avail_bytes{mountpoint="/"} / node_filesystem_size_bytes{mountpoint="/"}) * 100

# HTTP request rate
rate(http_requests_total[5m])

# 95th percentile latency
histogram_quantile(0.95, rate(http_request_duration_seconds_bucket[5m]))
```

## مبحث ۶ — Grafana

- `http://localhost:3000` → admin/admin (change it!)
- datasource auto-provisioned (Prometheus)
- dashboards: import از grafana.com (ID 1860 برای node exporter)

## مبحث ۷ — alerting (intro)

```yaml
# prometheus.yml
rule_files: ['/etc/prometheus/rules.yml']
# rules.yml:
groups:
  - name: node
    rules:
      - alert: HighCPU
        expr: 100 - (avg(rate(node_cpu_seconds_total{mode="idle"}[5m])) * 100) > 80
        for: 5m
        labels: {severity: warning}
        annotations: {summary: "CPU >80% for 5m"}
```

## کد
- `src/docker-compose.yml` — Prometheus + node_exporter + Grafana (validated)
- `src/prometheus/prometheus.yml` — scrape config
- `src/grafana/datasources/` + `dashboards/` — provisioning

**توجه:** Docker daemon در این محیط در دسترس نبود — `docker compose config` validate شد ولی stack اجرا نشد. در ef-lab یا هر محیط با Docker اجرا کنید.

## چه چیزهایی خراب می‌شود
| مشکل | علت | راه‌حل |
|---|---|---|
| Grafana به Prometheus وصل نمی‌شود | network/URL | `http://prometheus:9090` در compose network |
| node metrics نیست | volume mounts | `/proc`، `/sys`، `/` باید mount شوند |
| disk metrics اشتباه | mount-points-exclude | regex را چک کنید |
| Prometheus disk پر | retention زیاد | `--storage.tsdb.retention.time=15d` یا `--storage.tsdb.retention.size` |
| scrape fail | target down | `up` metric را چک کنید |
| Grafana admin/admin | default password | `GF_SECURITY_ADMIN_PASSWORD` env |

## بهترین Practices
- retention را محدود کنید (۱۵d default خوب است)
- alerting rules را از روز اول بنویسید
- Grafana dashboards را version-control کنید (provisioning)
- node_exporter فقط read-only mounts
- metrics cardinality را کم نگه دارید (labels کم)

## جمع‌بندی

Monitoring stack را با docker-compose ساختید — metrics foundation برای sessionهای بعدی.

**جلسهٔ بعدی:** session-29 — backups و restore

## لینک‌های مرتبط
- `dotnet/19-devops-cloud/session-147` — OpenTelemetry (traces+metrics)
