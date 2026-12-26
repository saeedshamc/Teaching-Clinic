# راه‌حل تمرین‌های جلسهٔ ۴۲

```bash
cd src && python -m pytest test_coverage_gate.py -v  # 3 passed
echo '{"total":{"lines":{"pct":75}}}' > cov.json
python coverage_gate.py cov.json 80  # FAIL (exit 1)
```
