// جلسه ۲۱ — Interface

// کلاس با چند interface
var shapes = new List<IShape>
{
    new Circle { R = 5 }, new Rectangle { W = 3, H = 4 }
};
foreach (var s in shapes)
    Console.WriteLine($"{s.GetType().Name}: Area={s.Area():F2}");

// capability check
foreach (var s in shapes)
{
    if (s is IPrintable p) p.Print();
    if (s is IDrawable d) d.Draw();
}

// IEnumerable — foreach کار می‌کند چون interface دارد
IEnumerable<int> nums = new List<int> { 1, 2, 3 };
foreach (var n in nums) Console.Write($"{n} ");

// IComparable
var items = new List<string> { "banana", "apple", "cherry" };
items.Sort();   // IComparable<string> استفاده می‌شود
Console.WriteLine($"\nSorted: {string.Join(", ", items)}");

public interface IShape { double Area(); }
public interface IPrintable { void Print(); }
public interface IDrawable { void Draw(); }

public class Circle : IShape, IPrintable
{
    public double R { get; set; }
    public double Area() => Math.PI * R * R;
    public void Print() => Console.WriteLine($"Printing circle r={R}");
}

public class Rectangle : IShape, IDrawable
{
    public double W { get; set; } public double H { get; set; }
    public double Area() => W * H;
    public void Draw() => Console.WriteLine($"Drawing rect {W}x{H}");
}
