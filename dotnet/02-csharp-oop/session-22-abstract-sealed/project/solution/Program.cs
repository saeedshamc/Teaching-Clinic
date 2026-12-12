// پاسخ پروژهٔ جلسه ۲۲
public abstract class Report
{
    public string Title { get; set; } = "";
    public void Generate()
    {
        Console.WriteLine($"=== {Title} ===");
        var data = CollectData();
        var formatted = Format(data);
        Save(formatted);
        Console.WriteLine("--- done ---");
    }
    protected abstract string CollectData();
    protected abstract string Format(string raw);
    protected virtual void Save(string content) => Console.WriteLine(content);
}

public class PdfReport : Report
{
    protected override string CollectData() => "users:100,orders:500";
    protected override string Format(string raw) => $"PDF[{raw}]";
}

public class CsvReport : Report
{
    protected override string CollectData() => "users:100,orders:500";
    protected override string Format(string raw) => raw.Replace(":", ",").Replace("users", "کاربران");
}

var reports = new List<Report> { new PdfReport { Title = "گزارش PDF" }, new CsvReport { Title = "گزارش CSV" } };
foreach (var r in reports) r.Generate();
