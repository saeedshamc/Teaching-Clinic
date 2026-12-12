// پاسخ پروژهٔ جلسه ۳۹
var dir = Path.Combine(Path.GetTempPath(), "parallel_test");
Directory.CreateDirectory(dir);
for (int i = 1; i <= 5; i++)
    File.WriteAllText(Path.Combine(dir, $"file{i}.txt"), string.Join("\n", Enumerable.Range(1, 1000).Select(x => $"line {x} file {i}")));

// Sequential
var sw = Stopwatch.StartNew();
var seqResults = new List<int>();
foreach (var f in Directory.GetFiles(dir))
{
    var lines = File.ReadAllLines(f);
    seqResults.Add(lines.Count(l => l.Contains("line 500")));
}
sw.Stop();
Console.WriteLine($"Sequential: {sw.ElapsedMilliseconds}ms — {seqResults.Count} files");

// Parallel
sw.Restart();
var tasks = Directory.GetFiles(dir).Select(f => Task.Run(() =>
{
    var lines = File.ReadAllLines(f);
    return lines.Count(l => l.Contains("line 500"));
})).ToArray();
var parResults = await Task.WhenAll(tasks);
sw.Stop();
Console.WriteLine($"Parallel: {sw.ElapsedMilliseconds}ms — {parResults.Length} files");
Console.WriteLine($"Speedup: {(double)sw.ElapsedMilliseconds / 5:F1}x faster");

Directory.Delete(dir, true);
