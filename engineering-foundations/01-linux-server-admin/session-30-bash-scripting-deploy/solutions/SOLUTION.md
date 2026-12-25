# راه‌حل تمرین‌های جلسهٔ ۳۰

## آسان
```bash
cd src && bash test_deploy.sh   # python + node deploy, bogus rejected
./deploy-app.sh bogus x /tmp/x  # → [ERROR] unknown type
```

## متوسط
```bash
# deploy-node.sh — atomic symlink cutover
./deploy-app.sh node node-app /srv/app/releases/v1
ln -sfn /srv/app/releases/v1 /srv/app/current
systemctl restart app
curl -sf http://localhost:3000/health || rollback
```

## سخت
```bash
# rollback.sh
ls -t /srv/app/releases | head -2 | tail -1  # previous release
ln -sfn "/srv/app/releases/$PREV" /srv/app/current
systemctl restart app
```
