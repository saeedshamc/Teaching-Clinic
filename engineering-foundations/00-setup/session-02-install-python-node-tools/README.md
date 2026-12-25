# جلسهٔ ۲ — نصب Python، Node.js و ابزارهای Lab

## اهداف یادگیری
- نصب Python 3، Node.js LTS و ابزارهای خط فرمان داخل lab
- ساخت venv و نصب pytest/TypeScript
- اولین اجرای end-to-end ابزارها

## پیش‌نیازها
- جلسهٔ ۱: lab environment آماده

## مدت پیشنهادی: ۶۰ دقیقه

## مبحث ۱ — چه ابزارهایی لازم داریم؟

| ابزار | کاربرد در دوره |
|---|---|
| Python 3 + pytest | DSA، NoSQL، Security labs |
| Node.js LTS + TypeScript | DSA (TS)، Next.js API handlers، SEO |
| curl / httpie | تست API |
| jq | پردازش JSON در shell |
| git | commitها |

## مبحث ۲ — نصب داخل ef-lab

```bash
docker exec -it ef-lab bash
apt-get update
bash /workspace/setup-tools.sh    # اسکریپت idempotent این جلسه
```

اسکریپت `src/setup-tools.sh`:
- `apt-get install` برای python3, pip, curl, jq
- NodeSource setup برای Node 22 LTS
- httpie (اختیاری)
- در انتها verify با `--version`

**چرا داخل lab نه host؟** چون lab را هر وقت خواستید destroy می‌کنید — host تمیز می‌ماند.

## مبحث ۳ — venv و pytest

```bash
python3 -m venv .venv
source .venv/bin/activate
pip install pytest
pytest --version
```

venv هر پروژه پکیج‌های خودش را جدا نگه می‌دارد — هیچ‌وقت `pip install` سراسری نزنید.

## مبحث ۴ — TypeScript

```bash
npm install -g typescript
tsc --version
```

برای DSA sessionها از `tsc` برای کامپایل و `node --test` برای اجرا استفاده می‌کنیم.

## مبحث ۵ — first lab

`src/first-lab.sh` همهٔ ابزارها را end-to-end تست می‌کند:
python version → node version → curl به example.com → jq parse.

## چه چیزهایی خراب می‌شود

| مشکل | علت | راه‌حل |
|---|---|---|
| `externally-managed-environment` | Debian PEP 668 | از venv استفاده کنید یا `--break-system-packages` |
| node قدیمی | repo پیش‌فرض دبیان | NodeSource setup_22.x |
| `http: command not found` | httpie نصب نشد | `pip install httpie` در venv |
| curl بدون شبکه | container بدون net | `docker compose`_network را چک کنید |

## بهترین Practices
- همیشه داخل venv کار کنید
- نسخه‌ها را pin کنید (`node@22`, `python3.12`)
- `first-lab.sh` را به‌عنوان smoke test نگه دارید

## جمع‌بندی

ابزارها نصب شدند — Python+pytest برای backend labs، Node+TS برای frontend/API labs.

**جلسهٔ بعدی:** session-03 — Git، repo و conventions دوره

## لینک‌های مرتبط
- `Py/` — دورهٔ Python
- `TypeScript/` — دورهٔ TypeScript
- `nextjs/` — دورهٔ Next.js
