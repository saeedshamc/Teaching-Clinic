# جلسه ۸۶ — VPS و Nginx

## اهداف یادگیری
- Next.js را روی VPS با PM2 یا Docker اجرا کنید.
- Nginx را به‌عنوان reverse proxy تنظیم کنید.
- SSL با Let's Encrypt اضافه کنید.

## پیش‌نیازها
- جلسه ۸۵

## مدت زمان پیشنهادی
۴۵ دقیقه

## توضیح تئوری

### اجرا با PM2
```bash
npm run build
npm install -g pm2
pm2 start npm --name "next-app" -- start
pm2 save
pm2 startup
```

### Nginx config
```nginx
server {
  listen 80;
  server_name example.com;

  location / {
    proxy_pass http://localhost:3000;
    proxy_http_version 1.1;
    proxy_set_header Upgrade $http_upgrade;
    proxy_set_header Connection 'upgrade';
    proxy_set_header Host $host;
    proxy_cache_bypass $http_upgrade;
  }
}
```

### SSL با Certbot
```bash
sudo certbot --nginx -d example.com
```

## کد جلسه
`src/` — deploy scripts.

## جمع‌بندی
VPS + Nginx = full control. جلسهٔ بعد CI/CD.
