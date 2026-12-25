# راه‌حل تمرین‌های جلسهٔ ۱۹

## آسان
```bash
cd src && python -m pytest test_ipcalc.py -v   # 4 passed
bash /workspace/net-inspect.sh   # در ef-lab
```

## متوسط
```python
from ipcalc import subnet_info
print(subnet_info('172.16.0.0/12'))
# prefix=12, network=172.16.0.0, broadcast=172.31.255.255, hosts=~1M
```
`ss -tlnp` → LISTEN روی portهای مختلف با process names.

## سخت
```python
def expand_cidr(cidr):
    n = network(cidr)
    return [str(ip) for ip in n]
```
`net-diag.sh`: ping gateway (`ip route | awk '/default/{print $3;exit}'`), `dig +short`, `timeout 2 bash -c '</dev/tcp/host/port'`.
