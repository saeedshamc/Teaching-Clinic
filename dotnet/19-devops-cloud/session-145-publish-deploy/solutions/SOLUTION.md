# راه‌حل تمرین‌های جلسهٔ ۱۴۵

## آسان
```bash
dotnet publish -c Release -r linux-x64 --self-contained false -o ./publish-linux
```
`appsettings.Staging.json`:
```json
{
  "ConnectionStrings": { "Default": "Host=staging-db" }
}
```

## متوسط
```yaml
- name: Deploy
  run: |
    dotnet publish -c Release -o ./publish
    scp -i ${{ secrets.SSH_KEY }} -r ./publish ${{ secrets.DEPLOY_USER }}@${{ secrets.DEPLOY_HOST }}:/var/www/app/
```

## سخت
```bash
# blue-green: دو پوشه app-blue و app-green
# nginx upstream را به active instance pointer تغییر می‌دهد
ln -sfn /var/www/app-green /var/www/app-current
nginx -s reload
```
