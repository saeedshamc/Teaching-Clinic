// پاسخ پروژهٔ جلسه ۴۵
public class Downloader
{
    public async Task<string> DownloadFileAsync(string name, IProgress<int>? progress = null, CancellationToken ct = default)
    {
        for (int i = 0; i <= 100; i += 10)
        {
            ct.ThrowIfCancellationRequested();
            await Task.Delay(50, ct);
            progress?.Report(i);
        }
        return $"Content of {name}";
    }

    public async Task<List<string>> DownloadAllAsync(IEnumerable<string> files, IProgress<(string file, int pct)>? progress = null, CancellationToken ct = default)
    {
        var results = new List<string>();
        foreach (var file in files)
        {
            ct.ThrowIfCancellationRequested();
            var data = await DownloadFileAsync(file, new Progress<int>(p => progress?.Report((file, p))), ct);
            results.Add(data);
        }
        return results;
    }
}

var downloader = new Downloader();
var files = Enumerable.Range(1, 10).Select(i => $"file{i}.txt").ToList();
var cts = new CancellationTokenSource();

var progress = new Progress<(string file, int pct)>(p => Console.WriteLine($"  {p.file}: {p.pct}%"));

var downloadTask = downloader.DownloadAllAsync(files, progress, cts.Token);

_ = Task.Run(async () =>
{
    await Task.Delay(300);
    Console.WriteLine("\nCancelling download...");
    cts.Cancel();
});

try
{
    var results = await downloadTask;
    Console.WriteLine($"Downloaded {results.Count} files");
}
catch (OperationCanceledException)
{
    Console.WriteLine("Download cancelled by user");
}
