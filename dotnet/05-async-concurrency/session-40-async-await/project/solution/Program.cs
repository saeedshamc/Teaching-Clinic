// پاسخ پروژهٔ جلسه ۴۰
public class Downloader
{
    private readonly HttpClient _http;
    public Downloader() => _http = new HttpClient();

    public async Task<string> DownloadAsync(string url, CancellationToken ct = default)
    {
        ct.ThrowIfCancellationRequested();
        var response = await _http.GetAsync(url, ct);
        response.EnsureSuccessStatusCode();
        return await response.Content.ReadAsStringAsync(ct);
    }

    public async Task<List<string>> DownloadAllAsync(IEnumerable<string> urls, IProgress<int>? progress = null, CancellationToken ct = default)
    {
        var results = new List<string>();
        var completed = 0;
        var tasks = urls.Select(async url =>
        {
            var data = await DownloadAsync(url, ct);
            results.Add(data);
            completed++;
            progress?.Report(completed * 100 / urls.Count());
            return data;
        });
        await Task.WhenAll(tasks);
        return results;
    }
}

// تست با URLهای fake (HttpClient واقعی نیاز به اینترنت دارد)
// در عمل: urls = ["https://api.example.com/data1", ...]
// Console.WriteLine(await downloader.DownloadAllAsync(urls, new Progress<int>(p => Console.WriteLine($"{p}%"))));
Console.WriteLine("Downloader ready — در عمل URLهای واقعی بدهید");
