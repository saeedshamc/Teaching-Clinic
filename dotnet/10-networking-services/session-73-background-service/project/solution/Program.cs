// پاسخ پروژهٔ جلسه ۷۳ — Report Generator Worker
using System.Threading;

Console.WriteLine("=== Report Generator Worker ===");

var cts = new CancellationTokenSource();
var worker = Task.Run(() => GenerateDailyReportAsync(cts.Token));

await Task.Delay(3000);
cts.Cancel();
await worker;

static async Task GenerateDailyReportAsync(CancellationToken token)
{
    while (!token.IsCancellationRequested)
    {
        var report = $"Daily Report - {DateTime.Now:yyyy-MM-dd}\n" +
                     $"Generated at: {DateTime.Now:HH:mm:ss}\n" +
                     $"Users: {Random.Shared.Next(100, 500)}\n" +
                     $"Orders: {Random.Shared.Next(50, 200)}";

        var fileName = $"report_{DateTime.Now:yyyyMMdd}.txt";
        await File.WriteAllTextAsync(fileName, report, token);
        Console.WriteLine($"Report generated: {fileName}");

        await Task.Delay(TimeSpan.FromDays(1), token);   // daily — demo uses delay
    }
}
