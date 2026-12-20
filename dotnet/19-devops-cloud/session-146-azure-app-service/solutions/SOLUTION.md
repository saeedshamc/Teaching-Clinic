# راه‌حل تمرین‌های جلسهٔ ۱۴۶

## آسان
```bash
az webapp up --name clinic-api --resource-group rg-clinic \
  --runtime "DOTNET|10.0" --sku B1 --os-type Linux
```

## متوسط
```yaml
- name: Deploy to staging
  uses: azure/webapps-deploy@v3
  with:
    app-name: clinic-api
    slot-name: staging
    publish-profile: ${{ secrets.AZURE_WEBAPP_PUBLISH_PROFILE }}
- name: Swap slots
  run: az webapp deployment slot swap --name clinic-api --resource-group rg-clinic --slot staging --target-slot production
```

## سخت
```bash
az monitor autoscale create --resource-group rg-clinic \
  --resource clinic-api --resource-type Microsoft.Web/sites \
  --min-count 1 --max-count 10 \
  --rules scale-on-cpu
```
