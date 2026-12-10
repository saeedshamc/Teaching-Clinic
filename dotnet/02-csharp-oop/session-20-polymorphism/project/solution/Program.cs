// پاسخ پروژهٔ جلسه ۲۰
public abstract class Shape { public abstract double Area(); public abstract double Perimeter(); }
public class Circle : Shape { public double R { get; set; } public override double Area() => Math.PI * R * R; public override double Perimeter() => 2 * Math.PI * R; }
public class Rectangle : Shape { public double W { get; set; } public double H { get; set; } public override double Area() => W * H; public override double Perimeter() => 2 * (W + H); }
public class Triangle : Shape { public double A { get; set; } public double B { get; set; } public double C { get; set; }
    public override double Area() { double s = (A+B+C)/2; return Math.Sqrt(s*(s-A)*(s-B)*(s-C)); }
    public override double Perimeter() => A + B + C; }

var shapes = new List<Shape>
{
    new Circle { R = 5 }, new Rectangle { W = 4, H = 6 },
    new Triangle { A = 3, B = 4, C = 5 }
};
Console.WriteLine($"تعداد: {shapes.Count}");
Console.WriteLine($"مجموع مساحت: {shapes.Sum(s => s.Area()):F2}");
Console.WriteLine($"مجموع محیط: {shapes.Sum(s => s.Perimeter()):F2}");
foreach (var s in shapes)
    Console.WriteLine($"{s.GetType().Name}: Area={s.Area():F2}, Perimeter={s.Perimeter():F2}");
