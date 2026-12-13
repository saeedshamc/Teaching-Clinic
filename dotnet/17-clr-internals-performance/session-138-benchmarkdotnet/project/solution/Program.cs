using BenchmarkDotNet.Attributes;
using BenchmarkDotNet.Running;

var summary = BenchmarkRunner.Run<StringBenchmarks>();
Console.WriteLine(summary);

public class StringBenchmarks
{
    private string _text = "";
    private string[] _words = Array.Empty<string>();

    [GlobalSetup]
    public void Setup()
    {
        _text = string.Join(" ", Enumerable.Range(0, 100).Select(i => $"word{i}"));
        _words = _text.Split(' ');
    }

    [Benchmark]
    public int StringConcat()
    {
        var result = "";
        for (int i = 0; i < _words.Length; i++)
            result += _words[i] + " ";
        return result.Length;
    }

    [Benchmark]
    public int StringBuilder()
    {
        var sb = new System.Text.StringBuilder();
        for (int i = 0; i < _words.Length; i++)
            sb.Append(_words[i]).Append(' ');
        return sb.Length;
    }

    [Benchmark]
    public int StringJoin()
    {
        var result = string.Join(" ", _words);
        return result.Length;
    }

    [Benchmark]
    public int LinqSelect()
    {
        var result = _words.Select(w => w.ToUpper()).ToArray();
        return result.Length;
    }

    [Benchmark]
    public int ManualLoop()
    {
        var result = new string[_words.Length];
        for (int i = 0; i < _words.Length; i++)
            result[i] = _words[i].ToUpper();
        return result.Length;
    }
}
