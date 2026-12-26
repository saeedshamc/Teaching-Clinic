# جلسهٔ ۹۶ — Pagination، Filtering و Sorting

## اهداف یادگیری
- Offset pagination
- Cursor pagination
- Filtering با query params
- Sorting با whitelist
- 언제 کدام pagination

## پیش‌نیازها
- session-95 (URL design)

## مدت پیشنهادی: ۷۰ دقیقه

## مبحث ۱ — Pagination

### Offset Pagination
```
GET /patients?page=2&per_page=20
```
- ✅ Simple، user می‌تواند به هر صفحه برود
- ❌ **Unstable** — insert/delete بین صفحات items را shift می‌کند
- ❌ Slow در offset بالا (`OFFSET 100000`)

### Cursor Pagination
```
GET /patients?cursor=eyJpZCI6NDJ9&per_page=20
# response: {"data": [...], "next_cursor": "..."}
```
- ✅ Stable — cursor به last seen item اشاره می‌کند
- ✅ Fast — `WHERE id > cursor`
- ❌ User نمی‌تواند به page 5 برود (فقط next/prev)
- ❌ نیاز به sortable unique field

## مبحث ۲ — کد

`src/pagination.py`:

- `paginate_offset()` — page/per_page با meta (total, has_next, has_prev)
- `encode_cursor()` / `decode_cursor()` — base64 JSON cursor
- `paginate_cursor()` — stable pagination با (value, timestamp) tuple
- `apply_filters()` — whitelist filters با operators (eq, gte, lte, contains)
- `apply_sorting()` — sort با `?sort=field` یا `?sort=-field`

`src/test_pagination.py` — ۶ تست.

## مبحث ۳ — Filtering

```
GET /patients?status=active&age__gte=18&name__contains=ali
```

**Operators:**
- `field=value` → equality
- `field__gte`, `field__lte` → range
- `field__contains` → substring
- `field__in` → multiple values

**Rule:** هرگز فیلد arbitrary را filter نکنید — whitelist کنید.

## مبحث ۴ — Sorting

```
GET /patients?sort=name        # ascending
GET /patients?sort=-created_at # descending
GET /patients?sort=name,-age   # multi-field
```

**Rule:** فقط فیلدهای مجاز — `ORDER BY` injection را جلوگیری می‌کند.

## کد
- Pagination + filtering + sorting + tests — پاس

## چه چیزهایی خراب می‌شود
| مشکل | علت | راه‌حل |
|---|---|---|
| Items duplicate/skipped در pagination | concurrent inserts با offset | cursor pagination |
| `OFFSET 1000000` slow | deep offset | cursor یا keyset |
| Filter روی هر فیلد | SQL injection risk | whitelist filters |
| Sort روی هر field | performance + injection | whitelist sort fields |
| Cursor بدون unique field | unstable | composite cursor (value+ts) |

## بهترین Practices
- [ ] cursor برای large datasets
- [ ] offset برای small/admin UIs
- [ ] filter/sort whitelist
- [ ] `per_page` max limit (100)
- [ ] cursor opaque — client treat as string

## جمع‌بندی

Pagination و filtering را پیاده کردید.

**جلسهٔ بعدی:** session-97 — Error Handling و RFC 9457 Problem Details

## لینک‌های مرتبط
- session-91 — HTTP status codes
- session-97 — error format
- session-103 — DRF pagination/filtering
- session-114 — API ecosystem
