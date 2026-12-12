// جلسه ۲۲ — Abstract و Sealed

// abstract — Shape
Shape[] shapes = { new Circle { R = 3, Name = "دایره" }, new Square { Side = 4, Name = "مربع" } };
foreach (var s in shapes) Console.WriteLine(s.Describe());

// template method — DataImporter
var csv = new CsvImporter();
csv.Import();
var json = new JsonImporter();
json.Import();

// sealed
var token = new SecurityToken("abc123");
Console.WriteLine($"Token: {token.Value}");

public abstract class Shape
{
    public string Name { get; set; } = "";
    public abstract double Area();
    public virtual string Describe() => $"{Name}: مساحت={Area():F2}";
}

public class Circle : Shape { public double R { get; set; } public override double Area() => Math.PI * R * R; }
public class Square : Shape { public double Side { get; set; } public override double Area() => Side * Side; }

public abstract class DataImporter
{
    public void Import()
    {
        var raw = ReadData();
        var cleaned = Clean(raw);
        Save(cleaned);
        Console.WriteLine("=== Import completed ===");
    }
    protected abstract string ReadData();
    protected abstract string Clean(string raw);
    protected virtual void Save(string data) => Console.WriteLine($"Saved → {data}");
}

public class CsvImporter : DataImporter
{
    protected override string ReadData() => "name,age\nAli,30\nReza,25";
    protected override string Clean(string raw) => raw.Replace("\n", " | ");
}

public class JsonImporter : DataImporter
{
    protected override string ReadData() => "{\"name\":\"Ali\"}";
    protected override string Clean(string raw) => raw.Replace(" ", "");
}

public sealed class SecurityToken
{
    public string Value { get; }
    public SecurityToken(string v) => Value = v;
}
