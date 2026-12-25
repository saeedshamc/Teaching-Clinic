# راه‌حل تمرین‌های جلسهٔ ۳۲

## آسان
```bash
bash src/branch-flow.sh   # graph با merge commit
python src/test_commits.py  # ۷ OK
```

## متوسط
conflict: روی main و feature هر دو app.txt را تغییر دهید → merge conflict می‌گیرید؛ با `git mergetool` حل کنید.

## سخت
feature flag: `flags.json` با `{"new_ui": false}` + `if flags["new_ui"]` در کد؛ flag را در CI toggle کنید.
