# جلسه ۱۳۹ — Hashing و رمزنگاری

## اهداف یادگیری
- Hashing vs Encryption
- SHA256, SHA512
- Password hashing با salt (PBKDF2)
- Symmetric encryption (AES)
- Asymmetric encryption (RSA)
- HMAC برای data integrity

## پیش‌نیازها
- جلسات fundamentals

## مدت زمان پیشنهادی
۴۰ دقیقه

---

## ۱. Hashing vs Encryption

| Feature | Hashing | Encryption |
|---|---|---|
| Direction | One-way | Two-way |
| Reversible | No | Yes (with key) |
| Use | Passwords, checksums | Confidential data |
| Output | Fixed length | Variable length |

## ۲. Hashing — SHA256/SHA512

```csharp
using System.Security.Cryptography;
using System.Text;

var password = "MySecurePassword123!";
var hash = SHA256.HashData(Encoding.UTF8.GetBytes(password));
Console.WriteLine(Convert.ToHexString(hash));
// Output: 3D0EFB0E3071066FA0807984C1B3EBE21915AD246309F8E3E642EB6931FC2434
```

**Problem:** Same input = same output — vulnerable to rainbow tables.

## ۳. Password Hashing با Salt

```csharp
// Generate salt
var salt = RandomNumberGenerator.GetBytes(16);

// Hash password with salt (PBKDF2)
var hash = Rfc2898DeriveBytes.Pbkdf2(
    password, salt, 100000, HashAlgorithmName.SHA256, 32);

// Store salt + hash in database
// Verify later
var verifyHash = Rfc2898DeriveBytes.Pbkdf2(
    password, salt, 100000, HashAlgorithmName.SHA256, 32);
bool isValid = CryptographicOperations.FixedTimeEquals(hash, verifyHash);
```

**Best practice:** 100,000+ iterations, unique salt per password.

## ۴. Symmetric Encryption — AES

```csharp
using var aes = Aes.Create();
aes.Key = key;   // 32 bytes for AES-256
aes.IV = iv;     // 16 bytes

using var encryptor = aes.CreateEncryptor();
var encrypted = encryptor.TransformFinalBlock(plaintextBytes, 0, plaintextBytes.Length);

// Decrypt
using var decryptor = aes.CreateDecryptor();
var decrypted = decryptor.TransformFinalBlock(encrypted, 0, encrypted.Length);
```

**Use:** Encrypting data at rest, files, messages.

## ۵. Asymmetric Encryption — RSA

```csharp
using var rsa = RSA.Create(2048);

// Encrypt with public key
var encrypted = rsa.Encrypt(data, RSAEncryptionPadding.OaepSHA256);

// Decrypt with private key
var decrypted = rsa.Decrypt(encrypted, RSAEncryptionPadding.OaepSHA256);
```

**Use:** Key exchange, digital signatures, secure communication.

## ۶. HMAC — Data Integrity

```csharp
var hmacKey = RandomNumberGenerator.GetBytes(32);
var data = "Patient: Ali, Diagnosis: Flu";

using var hmac = new HMACSHA256(hmacKey);
var hash = hmac.ComputeHash(Encoding.UTF8.GetBytes(data));

// Verify integrity — same data + same key = same hash
```

**Use:** Verify data hasn't been tampered with.

## ۷. Comparison

| Algorithm | Type | Use Case |
|---|---|---|
| SHA256 | Hash | Checksums, integrity |
| PBKDF2 | Password hash | Password storage |
| AES | Symmetric | Data encryption |
| RSA | Asymmetric | Key exchange, signatures |
| HMAC | MAC | Data authentication |

## ۸. Best Practices

- Never store plain text passwords
- Always use salt for password hashing
- Use PBKDF2 or Argon2 for passwords
- AES-256 for symmetric encryption
- RSA-2048+ for asymmetric
- HMAC for data integrity
- Never hardcode keys — use secrets management

## ۹. پروژهٔ این جلسه

- Hashing demo (SHA256, SHA512)
- Password hashing with PBKDF2
- AES encryption/decryption
- RSA encryption/decryption
- HMAC integrity check

## جمع‌بندی
- Hashing = one-way, for passwords/checksums
- Encryption = two-way, for confidential data
- Always salt passwords
- AES for symmetric, RSA for asymmetric
- HMAC for integrity
- جلسهٔ بعد: Security Headers و CORS
