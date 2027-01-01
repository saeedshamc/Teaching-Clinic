# راه‌حل تمرین‌های جلسهٔ ۱۷

## ۱. precedence
`=` exact > `^~` prefix > regex (~, ~*) > longest prefix > default.

## ۲. = vs prefix
`=` فقط دقیقاً همان path را match می‌کند؛ `/health` همهٔ `/health*` را می‌گیرد.

## ۳. tricky regex
`location /api/` prefix است ولی `location ~ /api/v1` regex بعداً می‌تواند آن را override کند — چون regex بعد از longest-prefix چک می‌شود.

## ۴. nested
```nginx
location /files/ {
    location ~* \.jpg$ { expires 7d; }
    try_files $uri =404;
}
```

## ۵. precedence lab
از `src/lab/nginx.conf` استفاده کنید — requestهای `/exact`, `/api/x`, `/users/1`, `/pic.jpg`, `/files/a` هرکدام location متفاوت می‌گیرند.
