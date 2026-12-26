# راه‌حل‌ها — جلسهٔ ۱۰۱

۱. SVG → text/html یا image/svg+xml — decide based on risk.
۲. loop روی parts، filter filename != None.
۳. magic bytes: JPEG=FF D8 FF، PNG=89 50 4E 47.
۴. chunked: upload-id + part-number + assemble.
۵. `scan_file(path)` → clean/infected.
۶. HMAC-signed URL با expiry.
