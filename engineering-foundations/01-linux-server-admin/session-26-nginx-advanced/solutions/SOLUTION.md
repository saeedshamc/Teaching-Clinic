# راه‌حل تمرین‌های جلسهٔ ۲۶

## آسان
```bash
cd src && python -m pytest test_nginx_advanced_lint.py -v   # 3 passed
python nginx_advanced_lint.py nginx-advanced.conf            # lint done
```

## متوسط
`nginx-test-upstreams.sh` در ef-vm → هر port UP/DOWN.
`ip_hash`: `hash $remote_addr consistent` در upstream — client با IP ثابت همیشه به همان server.

## سخت
X-Forwarded-For zone:
```nginx
limit_req_zone $http_x_forwarded_for zone=api_limit:10m rate=10r/s;
# مشکل: header قابل spoof — باید real_ip_header تنظیم شود
real_ip_header X-Forwarded-For;
set_real_ip_from 10.0.0.0/8;
```
Cache bypass:
```nginx
proxy_cache_bypass $http_cache_control;
proxy_no_cache $http_pragma $http_authorization;
```
