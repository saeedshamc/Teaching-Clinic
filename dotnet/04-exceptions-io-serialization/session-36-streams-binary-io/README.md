# جلسه ۳۶ — Stream و Binary I/O

## اهداف یادگیری
- `Stream` و derived streamها را بشناسید
- `MemoryStream`, `FileStream`, `BufferedStream` را به‌کار ببرید
- Binary I/O با `BinaryReader`/`BinaryWriter`

## پیش‌نیازها
- جلسهٔ ۳۵

## مدت زمان پیشنهادی
۴۵ دقیقه

---

## ۱. Stream چیست؟

جریان بایت — انتزاع روی منابع داده:

```
FileStream    → فایل
MemoryStream  → حافظه
NetworkStream → شبکه (در Web API)
CryptoStream  → رمزنگاری
GZipStream    → فشرده‌سازی
```

## ۲. Stream پایه

```csharp
Stream s = new MemoryStream();
s.WriteByte(42);
s.Position = 0;
int b = s.ReadByte();
s.Length; s.Position; s.CanRead; s.CanWrite;
```

## ۳. MemoryStream

```csharp
using var ms = new MemoryStream();
using (var writer = new StreamWriter(ms))
{
    writer.Write("سلام");
}
ms.Position = 0;
using var reader = new StreamReader(ms);
Console.WriteLine(reader.ReadToEnd());
```

## ۴. FileStream

```csharp
using var fs = new FileStream("data.bin", FileMode.Create, FileAccess.ReadWrite);
fs.WriteByte(0xFF);
fs.Position = 0;
Console.WriteLine(fs.ReadByte());
```

## ۵. BinaryReader/BinaryWriter

```csharp
using var fs = new FileStream("data.bin", FileMode.Create);
using var writer = new BinaryWriter(fs);
writer.Write(42);           // int
writer.Write("سلام");       // string با length prefix
writer.Write(3.14);         // double
writer.Write(true);         // bool

fs.Position = 0;
using var reader = new BinaryReader(fs);
Console.WriteLine(reader.ReadInt32());   // 42
Console.WriteLine(reader.ReadString());  // سلام
Console.WriteLine(reader.ReadDouble());  // 3.14
Console.WriteLine(reader.ReadBoolean()); // true
```

## ۶. Compression (GZip)

```csharp
using var input = File.OpenRead("data.txt");
using var output = File.Create("data.gz");
using var gzip = new GZipStream(output, CompressionMode.Compress);
input.CopyTo(gzip);   // فشرده‌سازی خودکار

// decompress
using var gzInput = new GZipStream(File.OpenRead("data.gz"), CompressionMode.Decompress);
using var reader = new StreamReader(gzInput);
Console.WriteLine(reader.ReadToEnd());
```

## ۷. Stream.CopyTo

```csharp
// کپی فایل — بدون لود در حافظه
using var src = File.OpenRead("source.bin");
using var dst = File.Create("dest.bin");
src.CopyTo(dst);   // خودکار buffer می‌کند
```

## خطاهای رایج
- `StreamReader`/`Writer` روی `FileStream` بدون dispose → file lock
- `Position` را فراموش کردن هنگام re-read
- `BinaryWriter` و `BinaryReader` ترتیب متفاوت → corruption
- buffer size کوچک → کند — `CopyTo` با buffer پیش‌فرض خوب است

## جمع‌بندی
- Stream = جریان بایت انتزاعی
- MemoryStream برای buffer در حافظه
- BinaryReader/Writer برای دادهٔ ساخت‌یافته
- GZipStream برای فشرده‌سازی
- جلسهٔ بعد: JSON
