# جلسهٔ ۱۴۹ — File Upload Security (پایان فاز ۸)

## اهداف یادگیری
- File upload attack vectors
- Extension vs MIME vs magic bytes validation
- Executable detection
- Filename sanitization
- Secure storage practices
- Virus scanning integration

## پیش‌نیازها
- session-145 (validation)، 148 (SSRF)

## مدت پیشنهادی: ۶۰ دقیقه

## مبحث ۱ — Upload Risks

```
Malicious file upload → RCE, stored XSS, path traversal
Vectors: double extension, MIME spoofing, polyglot files
```

## مبحث ۲ — Validation Layers

| Layer | Check | Bypass Risk |
|---|---|---|
| Extension | `.jpg` allowed | double ext `.php.jpg` |
| MIME type | `image/jpeg` | client-controlled |
| Magic bytes | `\xFF\xD8\xFF` | polyglot files |
| Content scan | virus/malware | zero-day |
| Execution | can't execute | server misconfig |

## مبحث ۳ — Secure Upload

```
1. Whitelist extensions + MIME types
2. Verify magic bytes match declared type
3. Scan for malware (ClamAV)
4. Rename file (random + hash)
5. Store outside webroot
6. Serve via separate domain/CDN
7. Set restrictive permissions
```

## مبحث ۴ — کد

`src/upload_lab.py`:
- `FileValidator` — type detection, extension check, magic bytes
- `UploadPolicy` — security policy config
- `UploadManager` — full validation pipeline
- `detect_upload_vulnerabilities()` — code scanner

`src/test_upload.py` — ۹ تست.

## مبحث ۵ — Common Attacks

| Attack | Example | Defense |
|---|---|---|
| Double extension | `shell.php.jpg` | check all extensions |
| MIME spoofing | `.exe` as `image/jpeg` | magic bytes check |
| Path traversal | `../../etc/passwd` | sanitize filename |
| Polyglot | valid image + PHP code | content scanning |
| Oversized file | DoS via large upload | size limit |

## مبحث ۶ — Pitfalls

| Pitfall | Fix |
|---|---|
| Trust client MIME | verify magic bytes |
| Store in webroot | outside webroot + CDN |
| Original filename | random rename |
| No size limit | enforce max size |
| Executable upload | block + scan |

## کد
- Validator + manager + policy + tests — پاس

## چه چیزهایی خراب می‌شود
| مشکل | علت | راه‌حل |
|---|---|---|
| RCE via upload | executable stored | block executables |
| Stored XSS | SVG with script | sanitize + CSP |
| Path traversal | `../` in filename | sanitize_filename |
| DoS | huge file upload | size limit + timeout |

## بهترین Practices
- [ ] Whitelist file types
- [ ] Verify magic bytes
- [ ] Rename files randomly
- [ ] Store outside webroot
- [ ] Serve via CDN/separate domain
- [ ] Virus scanning
- [ ] Size limits
- [ ] Content-Type headers on serve

## جمع‌بندی

فاز ۸ کامل شد — File upload security را آموختید.

**فاز بعدی:** فاز ۹ — Web Security II (جلسات ۱۵۰–۱۶۴)

## لینک‌های مرتبط
- session-145 — validation
- session-146 — XSS (SVG uploads)
- session-148 — SSRF
- session-150 — password hashing (فاز ۹)
