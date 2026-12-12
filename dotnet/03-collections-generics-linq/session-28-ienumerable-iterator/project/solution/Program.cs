// پاسخ پروژهٔ جلسه ۲۸
public record LogEntry(DateTime Timestamp, string Level, string Message);

public static class LogProcessor
{
    public static IEnumerable<LogEntry> ReadLog(string path)
    {
        if (!File.Exists(path)) yield break;
        foreach (var line in File.ReadLines(path))
        {
            var parts = line.Split('|', 3);
            if (parts.Length == 3 && DateTime.TryParse(parts[0], out var ts))
                yield return new LogEntry(ts, parts[1], parts[2]);
        }
    }

    public static IEnumerable<LogEntry> ErrorsOnly(IEnumerable<LogEntry> logs)
    {
        foreach (var l in logs)
            if (l.Level == "ERROR") yield return l;
    }
}

// ساخت فایل نمونه
var path = Path.Combine(Path.GetTempPath(), "sample.log");
File.WriteAllLines(path, new[]
{
    "2025-01-01 10:00|INFO|شروع",
    "2025-01-01 10:01|ERROR|خطا در اتصال",
    "2025-01-01 10:02|WARN|هشدار",
    "2025-01-01 10:03|ERROR|خطای دیگر",
});

Console.WriteLine("=== All ===");
foreach (var l in LogProcessor.ReadLog(path)) Console.WriteLine($"{l.Timestamp:HH:mm} {l.Level}: {l.Message}");
Console.WriteLine("=== Errors ===");
foreach (var l in LogProcessor.ErrorsOnly(LogProcessor.ReadLog(path))) Console.WriteLine($"{l.Timestamp:HH:mm} {l.Message}");
