# جلسه ۳۵ — File I/O

## اهداف یادگیری
- `File`, `Directory`, `Path` را به‌کار ببرید
- `StreamReader`/`StreamWriter` برای text I/O
- `File.ReadAllText`, `WriteAllText` و متدهای ساده را بشناسید

## پیش‌نیازها
- جلسهٔ ۳۴

## مدت زمان پیشنهادی
۴۵ دقیقه

---

## ۱. File — متدهای ساده

```csharp
// خواندن
string text = File.ReadAllText("data.txt");
string[] lines = File.ReadAllLines("data.txt");
byte[] bytes = File.ReadAllBytes("image.png");

// نوشتن
File.WriteAllText("out.txt", "محتوا");
File.WriteAllLines("out.txt", new[] { "line1", "line2" });
File.WriteAllBytes("out.bin", bytes);

// append
File.AppendAllText("log.txt", "new line\n");
```

## ۲. StreamReader/StreamWriter — برای فایل‌های بزرگ

```csharp
// خواندن خط به خط — حافظه‌کارآمد
using (var reader = new StreamReader("big.txt"))
{
    string? line;
    while ((line = reader.ReadLine()) != null)
        Console.WriteLine(line);
}

// نوشتن
using (var writer = new StreamWriter("out.txt"))
{
    writer.WriteLine("خط ۱");
    writer.Write("بدون newline");
}
```

## ۳. Path — مسیرها

```csharp
Path.Combine("folder", "file.txt");        // folder/file.txt
Path.GetFileName("C:/a/b/file.txt");       // file.txt
Path.GetDirectoryName("C:/a/b/file.txt"); // C:/a/b
Path.GetExtension("file.txt");            // .txt
Path.GetTempPath();                        // temp dir
Path.GetFullPath("relative/path");
```

## ۴. Directory

```csharp
Directory.Exists("path");
Directory.CreateDirectory("new/folder");
Directory.GetFiles("path", "*.txt");
Directory.GetDirectories("path");
Directory.Delete("path", recursive: true);
Directory.Move("old", "new");
```

## ۵. FileInfo/DirectoryInfo — OO

```csharp
var fi = new FileInfo("data.txt");
fi.Exists; fi.Length; fi.LastWriteTime; fi.Name;
fi.CopyTo("backup.txt"); fi.Delete();

var di = new DirectoryInfo("path");
di.GetFiles(); di.GetDirectories();
```

## ۶. async I/O

```csharp
string text = await File.ReadAllTextAsync("data.txt");
await File.WriteAllTextAsync("out.txt", text);
```

## خطاهای رایج
- `File.ReadAllText` روی فایل بزرگ → `OutOfMemoryException` → `StreamReader` استفاده کنید
- فراموش کردن `using`/`Dispose` → file lock
- path با `\` در string → از `Path.Combine` یا `@"..."` استفاده کنید
- file را بدون چک `Exists` باز کردن → `FileNotFoundException`

## جمع‌بندی
- `File.*` برای فایل‌های کوچک، `StreamReader/Writer` برای بزرگ
- `Path` برای مسیرهای cross-platform
- `using` همیشه برای IDisposable
- جلسهٔ بعد: Stream و Binary I/O
