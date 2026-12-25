# راه‌حل تمرین‌های جلسهٔ ۲

## آسان
```bash
docker exec -it ef-lab bash
apt-get update && bash /workspace/setup-tools.sh   # یا mount شده
bash /workspace/first-lab.sh
```

## متوسط
```bash
python3 -m venv .venv
source .venv/bin/activate
pip install pytest
pytest --version
npm install -g typescript
tsc --version
```

## سخت
```dockerfile
FROM ubuntu:24.04
RUN apt-get update && apt-get install -y python3 python3-pip python3-venv curl jq ca-certificates \
 && curl -fsSL https://deb.nodesource.com/setup_22.x | bash - \
 && apt-get install -y nodejs && rm -rf /var/lib/apt/lists/*
```
`verify-tools.sh` با `command -v` برای هر ابزار و `exit 1` در صورت نبود.
