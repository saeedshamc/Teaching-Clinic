# جلسهٔ ۱۷ — Server و Location Matching و Precedence

## اهداف

- server selection: `listen` + `server_name` + `default_server`.
- location matching: exact `=`، prefix `^~`، regex `~`/`~*`، longest prefix.
- ترتیب ارزیابی و مثال‌های tricky.
- nested location و `try_files`.

## پیش‌نیاز

جلسهٔ ۱۱ (vhost)، ۱۶

## مدت

۲.۵ ساعت

## تئوری

### server selection (به ترتیب)

1. `listen` socket match (IP:port)
2. `server_name` exact → wildcard → regex → default_server

### location matching — ترتیب دقیق nginx

برای هر request:

```
1. location = /exact        → اگر match، STOP (بالاترین priority)
2. طولانی‌ترین prefix match:
   - اگر ^~ داشته باشد → STOP، regex چک نمی‌شود
   - اگر prefix معمولی → regexها را هم چک کن
3. regex locationها به ترتیب appearance در config
   - ~  = case-sensitive
   - ~* = case-insensitive
4. اگر regex match → آن location
5. اگر هیچ regex match نشد → longest prefix location
```

### مثال tricky

```nginx
location /api/ { ... }          # prefix
location ~ /api/v1 { ... }      # regex — /api/v1/test به این می‌رسد!
location ^~ /api/ { ... }       # ^~ → regex هرگز چک نمی‌شود
```

### nested location

```nginx
location /files/ {
    location ~* \.(jpg|png)$ { expires 7d; }
    try_files $uri =404;
}
```

## لاب

`src/lab/` — کانفیگ با همهٔ انواع location + requestهای tricky:
- `/` → prefix
- `/exact` → exact
- `/api/users` → regex vs prefix battle
- `/files/pic.JPG` → nested regex
- `/Files/` → case sensitivity

```bash
cd src/lab && docker compose up -d && ./test.sh
```

## چه چیزهایی اشتباه پیش می‌رود

- ❌ فرض «اولین location در فایل برنده است» → regex بعد از prefix می‌تواندoverride کند.
- ❌ `location /api` بدون `/` آخر → `/apixyz` هم match می‌شود.
- ❌ regex بدون anchor `^...$` → match ناخواسته.
- ❌ `^~` را نمی‌شناسند → regex اشتباهی اجرا می‌شود.

## Production checklist

- [ ] exact match برای health checks
- [ ] `^~` برای pathهایی که regex نباید دست بخورد
- [ ] regex با anchor `^$`
- [ ] تست precedence با curl واقعی

## جمع‌بندی

- `=` > `^~` > regex > longest prefix > default.
- ترتیب regex = ترتیب appearance در config.
- `^~` regex را bypass می‌کند — برای performance و predictability.

## جلسهٔ بعد

جلسهٔ ۱۸ — Static Content، try_files، return، rewrite.

## لینک‌ها

- جلسهٔ ۱۶ — nginx-config-syntax
- جلسهٔ ۱۸ — nginx-static-content
- جلسهٔ ۱۱ — virtual-hosting (server matching)
