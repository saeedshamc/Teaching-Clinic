using System.Security.Cryptography;
using System.Text;

Console.WriteLine("=== Hashing and Cryptography Demo ===\n");

// 1. Hashing — one-way
Console.WriteLine("1. Hashing (one-way):");
var password = "MySecurePassword123!";

// SHA256
var sha256 = SHA256.HashData(Encoding.UTF8.GetBytes(password));
Console.WriteLine($"  SHA256: {Convert.ToHexString(sha256)}");

// SHA512
var sha512 = SHA512.HashData(Encoding.UTF8.GetBytes(password));
Console.WriteLine($"  SHA512: {Convert.ToHexString(sha512)[..32]}...");

// 2. Password hashing with salt (PBKDF2)
Console.WriteLine("\n2. Password Hashing with Salt (PBKDF2):");
var salt = RandomNumberGenerator.GetBytes(16);
var hash = Rfc2898DeriveBytes.Pbkdf2(password, salt, 100000, HashAlgorithmName.SHA256, 32);
Console.WriteLine($"  Salt: {Convert.ToHexString(salt)}");
Console.WriteLine($"  Hash: {Convert.ToHexString(hash)}");

// Verify
var verifyHash = Rfc2898DeriveBytes.Pbkdf2(password, salt, 100000, HashAlgorithmName.SHA256, 32);
Console.WriteLine($"  Password correct: {CryptographicOperations.FixedTimeEquals(hash, verifyHash)}");

// 3. Symmetric encryption (AES)
Console.WriteLine("\n3. AES Encryption (symmetric):");
var key = RandomNumberGenerator.GetBytes(32); // 256-bit
var iv = RandomNumberGenerator.GetBytes(16);  // 128-bit
var plaintext = "Secret message for clinic patient data";
var encrypted = EncryptAes(plaintext, key, iv);
var decrypted = DecryptAes(encrypted, key, iv);
Console.WriteLine($"  Original: {plaintext}");
Console.WriteLine($"  Encrypted: {Convert.ToHexString(encrypted)[..32]}...");
Console.WriteLine($"  Decrypted: {decrypted}");

// 4. Asymmetric encryption (RSA)
Console.WriteLine("\n4. RSA Encryption (asymmetric):");
using var rsa = RSA.Create(2048);
var rsaPlaintext = Encoding.UTF8.GetBytes("Confidential data");
var rsaEncrypted = rsa.Encrypt(rsaPlaintext, RSAEncryptionPadding.OaepSHA256);
var rsaDecrypted = rsa.Decrypt(rsaEncrypted, RSAEncryptionPadding.OaepSHA256);
Console.WriteLine($"  Original: {Encoding.UTF8.GetString(rsaPlaintext)}");
Console.WriteLine($"  Decrypted: {Encoding.UTF8.GetString(rsaDecrypted)}");

// 5. HMAC for data integrity
Console.WriteLine("\n5. HMAC-SHA256:");
var hmacKey = RandomNumberGenerator.GetBytes(32);
var data = "Patient: Ali, Diagnosis: Flu";
var hmac = new HMACSHA256(hmacKey);
var hmacHash = hmac.ComputeHash(Encoding.UTF8.GetBytes(data));
Console.WriteLine($"  Data: {data}");
Console.WriteLine($"  HMAC: {Convert.ToHexString(hmacHash)}");

// Helper methods
static byte[] EncryptAes(string plaintext, byte[] key, byte[] iv)
{
    using var aes = Aes.Create();
    aes.Key = key;
    aes.IV = iv;
    aes.Mode = CipherMode.CBC;
    aes.Padding = PaddingMode.PKCS7;

    using var encryptor = aes.CreateEncryptor();
    var plaintextBytes = Encoding.UTF8.GetBytes(plaintext);
    return encryptor.TransformFinalBlock(plaintextBytes, 0, plaintextBytes.Length);
}

static string DecryptAes(byte[] ciphertext, byte[] key, byte[] iv)
{
    using var aes = Aes.Create();
    aes.Key = key;
    aes.IV = iv;
    aes.Mode = CipherMode.CBC;
    aes.Padding = PaddingMode.PKCS7;

    using var decryptor = aes.CreateDecryptor();
    var plaintextBytes = decryptor.TransformFinalBlock(ciphertext, 0, ciphertext.Length);
    return Encoding.UTF8.GetString(plaintextBytes);
}
