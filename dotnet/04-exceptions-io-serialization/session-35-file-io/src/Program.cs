// جلسه ۳۵ — File I/O

// ۱. File ساده
var path = Path.Combine(Path.GetTempPath(), "demo.txt");
File.WriteAllText(path, "سلام دنیا\nخط دوم");
Console.WriteLine($"Content: {File.ReadAllText(path)}");
Console.WriteLine($"Lines: {File.ReadAllLines(path).Length}");

// ۲. StreamWriter برای فایل بزرگ
var bigPath = Path.Combine(Path.GetTempPath(), "big.txt");
using (var writer = new StreamWriter(bigPath))
{
    for (int i = 0; i < 100; i++) writer.WriteLine($"Line {i}");
}

// ۳. StreamReader خط به خط
int count = 0;
using (var reader = new StreamReader(bigPath))
{
    string? line;
    while ((line = reader.ReadLine()) != null && count < 3)
    {
        Console.WriteLine($"Read: {line}");
        count++;
    }
}

// ۴. Directory
var dir = Path.Combine(Path.GetTempPath(), "demo_dir");
Directory.CreateDirectory(dir);
File.WriteAllText(Path.Combine(dir, "a.txt"), "A");
File.WriteAllText(Path.Combine(dir, "b.txt"), "B");
Console.WriteLine($"Files: {string.Join(", ", Directory.GetFiles(dir).Select(Path.GetFileName))}");

// ۵. FileInfo
var fi = new FileInfo(path);
Console.WriteLine($"Size: {fi.Length} bytes, Modified: {fi.LastWriteTime:HH:mm}");

// cleanup
File.Delete(path); File.Delete(bigPath); Directory.Delete(dir, true);
