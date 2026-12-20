# پاسخ تمرین‌های جلسه ۱۳۹

1. Hashing = one-way (can't reverse)؛ Encryption = two-way (can decrypt)
2. Prevents rainbow table attacks — same password = different hash
3. AES = symmetric (same key)؛ RSA = asymmetric (public/private key pair)
4. `Rfc2898DeriveBytes.Pbkdf2(password, salt, 100000, SHA256, 32)`
5. `Aes.Create()` + `CreateEncryptor/CreateDecryptor` + CBC mode
6. `HMACSHA256` compute hash → store → verify on receipt
