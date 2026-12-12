// پاسخ پروژهٔ جلسه ۴۳
var images = Enumerable.Range(0, 10).Select(i =>
    Enumerable.Range(0, 1000).Select(j => new { X = j % 100, Y = j / 100, Brightness = Random.Shared.Next(256) }).ToList()
).ToList();

// Sequential
var sw = Stopwatch.StartNew();
var seqResult = images.Select(img => img.Select(p => p.Brightness + 50).Sum()).Sum();
sw.Stop();
Console.WriteLine($"Sequential: {seqResult} in {sw.ElapsedMilliseconds}ms");

// Parallel
sw.Restart();
var parResult = images.AsParallel().Select(img =>
    img.AsParallel().Select(p => p.Brightness + 50).Sum()
).Sum();
sw.Stop();
Console.WriteLine($"Parallel: {parResult} in {sw.ElapsedMilliseconds}ms");

// با MaxDegreeOfParallelism
sw.Restart();
var limited = images.AsParallel().WithDegreeOfParallelism(4).Select(img =>
    img.Sum(p => p.Brightness + 50)
).Sum();
sw.Stop();
Console.WriteLine($"Parallel(4): {limited} in {sw.ElapsedMilliseconds}ms");
