# جلسهٔ ۱۵ — نصب Nginx: Repository رسمی، پکیج distro و Source

## اهداف

- سه راه نصب nginx: official repo (nginx.org)، distro package، source build.
- تفاوت آن‌ها: version freshness، module availability، patch level.
- `nginx -V` و `nginx -V 2>&1` برای دیدن configure arguments.
- dynamic modules (`--with-compat`) و static modules.
- آیا binary build شده با OpenSSL system یا bundled.

## پیش‌نیاز

جلسهٔ ۱۴

## مدت

۲ ساعت

## تئوری

### سه راه نصب

| روش | version | modules | مناسب |
|---|---|---|---|
| distro package (`apt install nginx`) | stable ولی ممکن است قدیمی | محدود به آنچه packager کامپایل کرده | quick start، Debian/Ubuntu |
| official repo (nginx.org) | stable یا mainline به‌روز | کامل‌تر از distro | production روی Debian/Ubuntu/RHEL |
| source build | هر version | هر moduleی که بخواهید | custom modules، آخرین features |

### nginx -V

```
nginx version: nginx/1.27.1
built by gcc ...
configure arguments: --prefix=/etc/nginx --with-http_ssl_module ...
```

همهٔ `--with-*` ها moduleهای کامپایل‌شده را نشان می‌دهد. `--with-compat` برای dynamic modules لازم است.

### stable vs mainline

- **stable**: production — تغییرات minor.
- **mainline**: features جدید — برای testing.

### Dynamic modules

از nginx 1.9.11+: moduleهای third-party (مثل `nginx-module-vts` برای Prometheus، `headers-more`) را بدون rebuild می‌توان با `load_module` لود کرد — اگر nginx با `--with-compat` کامپایل شده باشد.

## لاب

`src/lab/` — دو Dockerfile:
1. `Dockerfile.repo` — Debian + official nginx.org repo → نصب و verify
2. `Dockerfile.source` — Alpine + build از source tarball → نصب و verify

`test.sh` هر دو را build می‌کند، `nginx -v` و `nginx -V` را چک می‌کند، و یک request واقعی می‌زند.

```bash
cd src/lab && ./test.sh
```

## چه چیزهایی اشتباه پیش می‌رود

- ❌ نصب از source بدون `--prefix` درست → config در جای اشتباه.
- ❌ فراموش `--with-compat` → dynamic modules کار نمی‌کنند.
- ❌ استفاده از mainline در production بدون تست.
- ❌ آپدیت package بدون `nginx -t` → config قدیمی ممکن است fail شود.

## Production checklist

- [ ] version pin شده (نه `latest`)
- [ ] `nginx -V` ثبت شده برای audit
- [ ] `--with-compat` اگر dynamic modules لازم است
- [ ] OS patches جداگانه مدیریت می‌شوند
- [ ] stable branch برای production

## جمع‌بندی

- repo رسمی = best practice برای بیشتر production.
- source = وقتی module خاص یا patch لازم است.
- `nginx -V` = منبع حقیقت برای «این binary چه دارد».

## جلسهٔ بعد

جلسهٔ ۱۶ — ساختار کانفیگ nginx.

## لینک‌ها

- جلسهٔ ۱۴ — nginx-architecture
- جلسهٔ ۱۶ — nginx-config-syntax
- جلسهٔ ۳۳ — nginx-dynamic-modules-openresty (dynamic modules عمیق‌تر)
