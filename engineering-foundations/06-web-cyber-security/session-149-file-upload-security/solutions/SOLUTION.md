# راه‌حل‌ها — جلسهٔ ۱۴۹

۱. parse image header → check dimensions → reject huge.
۲. PIL → resize → save thumbnail → separate storage.
۳. clamd.scan() → check result → quarantine if infected.
۴. track uploads per user → enforce daily/monthly limits.
۵. check for multiple file signatures → flag polyglot.
۶. serve with Content-Disposition: attachment + X-Content-Type-Options.
