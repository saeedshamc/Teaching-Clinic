# پروژهٔ جلسهٔ ۲ — Multi-site Lab

یک compose بسازید که:
- دو nginx site با `server_name` متفاوت (`alpha.test`، `beta.test`)
- یک backend PHP یا http-echo
- `site-a` به `/api/` پراکسی کند به backend از طریق Docker DNS
- `test.sh` هر سه را با `--resolve` و curl تست کند

## راه‌حل

`src/lab/` همین پروژه است — `docker compose up -d && ./test.sh`.
