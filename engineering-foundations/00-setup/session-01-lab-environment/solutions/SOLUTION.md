# راه‌حل تمرین‌های جلسهٔ ۱

## آسان
```bash
bash src/check-lab.sh
# [OK]/[FAIL] برای هر ابزار — FAILها را برطرف کنید
docker compose -f src/lab-compose.yml up -d
docker exec -it ef-lab bash -c "cat /etc/os-release"
```

## متوسط
```bash
multipass launch 24.04 --name ef-vm
multipass shell ef-vm
systemctl status    # باید active باشد — VM سیستم واقعی است
```
compose volume:
```yaml
volumes:
  - ./workspace:/workspace
  - ${HOME}/notes:/notes
```

## سخت
```dockerfile
FROM ubuntu:24.04
RUN apt-get update && apt-get install -y vim curl htop && rm -rf /var/lib/apt/lists/*
CMD ["bash"]
```
`reset-lab.sh`:
```bash
#!/usr/bin/env bash
docker compose -f lab-compose.yml down -v
docker compose -f lab-compose.yml up -d --build
```
