# راه‌حل تمرین‌های جلسهٔ ۷

## ۱. cert anatomy
`openssl x509 -text` → Subject، Issuer، Validity، Subject Alternative Name، Public Key، Signature Algorithm.

## ۲. chain
Client باید بتواند به root trusted trust کند — leaf به‌تنهایی به CA issuer اشاره می‌کند ولی client باید intermediate را هم ببیند. `fullchain.pem` هر دو را دارد.

## ۳. SNI
بدون SNI، nginx نمی‌داند client برای چه hostnameای می‌آید → default server cert می‌دهد → `certificate name mismatch` برای hostnameهای دیگر.

## ۴. expiry
بعد از `notAfter`، TLS handshake fail می‌شود با `certificate has expired` — browser/show warning.

## ۵. intermediate CA
Root (offline، long-lived) → Intermediate (online، shorter-lived) → Server. اگر intermediate compromise شود، root سالم می‌ماند و فقط آن intermediate revoke می‌شود. مسیر رایج: Let's Encrypt از همین مدل استفاده می‌کند.
