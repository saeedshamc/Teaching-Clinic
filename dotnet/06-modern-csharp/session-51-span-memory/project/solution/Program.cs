// پاسخ پروژهٔ جلسه ۵۱
public static class CsvParser
{
    public static IEnumerable<ReadOnlyMemory<char>> ParseLine(ReadOnlyMemory<char> line)
    {
        var span = line.Span;
        int start = 0;
        for (int i = 0; i <= span.Length; i++)
        {
            if (i == span.Length || span[i] == ',')
            {
                yield return line.Slice(start, i - start);
                start = i + 1;
            }
        }
    }

    public static List<string> ParseCsv(string csv)
    {
        var result = new List<string>();
        var span = csv.AsSpan();
        int start = 0;
        for (int i = 0; i <= span.Length; i++)
        {
            if (i == span.Length || span[i] == ',')
            {
                result.Add(span[start..i].ToString());
                start = i + 1;
            }
        }
        return result;
    }
}

var csv = "name,age,city\nAli,30,Tehran\nReza,25,Shiraz";
var fields = CsvParser.ParseCsv("Ali,30,Tehran");
Console.WriteLine($"Fields: {string.Join(" | ", fields)}");

// Benchmark: با و بدون Span
var sw = Stopwatch.StartNew();
for (int i = 0; i < 100000; i++)
{
    var parts = "Ali,30,Tehran".Split(',');
    var name = parts[0];
}
sw.Stop();
Console.WriteLine($"Split: {sw.ElapsedMilliseconds}ms");

sw.Restart();
for (int i = 0; i < 100000; i++)
{
    var span = "Ali,30,Tehran".AsSpan();
    int comma = span.IndexOf(',');
    var name = span[..comma].ToString();
}
sw.Stop();
Console.WriteLine($"Span: {sw.ElapsedMilliseconds}ms");
