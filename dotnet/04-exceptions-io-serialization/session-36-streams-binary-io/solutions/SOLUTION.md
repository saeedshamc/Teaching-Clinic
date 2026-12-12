# پاسخ تمرین‌های جلسه ۳۶

## آسان
1. `using var ms=new MemoryStream(); using var w=new StreamWriter(ms); w.Write("hi"); ms.Position=0;`
2. `bw.Write(42); bw.Write("text"); bw.Write(3.14);` و `br.ReadInt32()` به همان ترتیب
3. `src.CopyTo(dst)` — stream به stream بدون لود کامل

## متوسط
4. `using var gz=new GZipStream(output,CompressionMode.Compress); input.CopyTo(gz);`
5. `new BufferedStream(new FileStream(path,...), 8192)` — بافر بزرگ‌تر

## سخت
```csharp
using var aes=Aes.Create();
aes.Key=...; aes.IV=...;
using var encryptor=aes.CreateEncryptor();
using var crypto=new CryptoStream(fs,encryptor,CryptoStreamMode.Write);
using var writer=new StreamWriter(crypto);
writer.Write("secret");
// decrypt با CreateDecryptor
```
