# جلسهٔ ۱۰۱ — File Upload

## اهداف یادگیری
- Multipart form-data
- File upload security
- Content-type validation
- Path traversal prevention
- Double extension attacks
- Secure file storage

## پیش‌نیازها
- session-98 (errors)، 100 (bulk)

## مدت پیشنهادی: ۷۰ دقیقه

## مبحث ۱ — Upload Methods

| Method | Use case |
|---|---|
| `multipart/form-data` | simple uploads |
| `PUT` با raw body | large files، resumable |
| Presigned URL (S3) | direct-to-storage، bypass server |

## مبحث ۲ — Security Checklist

```
✅ Validate content-type (نه فقط extension)
✅ Check file size limits
✅ Scan for malware (ClamAV)
✅ Store outside web root
✅ Random filenames (نه original)
✅ Path traversal prevention
✅ Double extension detection
✅ Content sniffing (نه trust header)
```

## مبحث ۳ — کد

`src/upload.py`:

- `FileUploadHandler` — validate + store
- `validate()` — size, type, extension, traversal checks
- `store()` — secure random name + SHA256
- `delete()` — cleanup
- `parse_multipart()` — simplified parser

`src/test_upload.py` — ۶ تست.

## مبحث ۴ — Attack Vectors

| Attack | Example | Defense |
|---|---|---|
| Path traversal | `../../../etc/passwd` | sanitize filename |
| Double ext | `shell.php.jpg` | check all extensions |
| Fake MIME | `.exe` as `image/jpeg` | content sniffing |
| Polyglot | valid image + PHP code | scan + re-encode |
| Zip bomb | huge decompressed | size limits post-extract |

## کد
- Upload handler + tests — پاس

## چه چیزهایی خراب می‌شود
| مشکل | علت | راه‌حل |
|---|---|---|
| RCE via upload | `.php` file executed | extension whitelist + random names |
| Path traversal | `../` in filename | sanitize + basename |
| Disk fill | huge upload | size limit + streaming |
| XSS via SVG | script in SVG | re-encode یا block SVG |

## بهترین Practices
- [ ] whitelist content-types
- [ ] random filenames (UUID)
- [ ] store outside web root
- [ ] virus scanning برای user uploads
- [ ] size limits (client + server)
- [ ] presigned URLs برای large files
- [ ] separate upload domain

## جمع‌بندی

File upload security را پیاده کردید.

**جلسهٔ بعدی:** session-102 — Long-Running Operations

## لینک‌های مرتبط
- session-100 — bulk operations
- session-102 — async operations
- session-103 — webhooks
- session-114 — upload security در production
