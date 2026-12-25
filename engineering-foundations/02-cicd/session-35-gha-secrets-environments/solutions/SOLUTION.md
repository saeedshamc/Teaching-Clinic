# راه‌حل تمرین‌های جلسهٔ ۳۵

```bash
cd src && python -m pytest test_secret_scan.py -v  # 4 passed
python secret_scan.py deploy.yml                   # clean
# فایل با password: hardcoded → flag می‌شود
```

environment protection: Settings → Environments → production → Required reviewers
