// جلسه ۲۳ — Enum و Struct

// enum ساده
Status s = Status.Active;
Console.WriteLine($"Status={s}, value={(int)s}");
Console.WriteLine($"Name={Enum.GetName(typeof(Status), s)}");

// enum با flags
var p = Permissions.Read | Permissions.Write;
Console.WriteLine($"Perms={p}, HasRead={p.HasFlag(Permissions.Read)}, HasExec={p.HasFlag(Permissions.Execute)}");

// struct
var p1 = new Point(0, 0);
var p2 = new Point(3, 4);
Console.WriteLine($"Distance={p1.Distance(p2):F2}");

// record struct (C# 10)
var a = new Point3D(1, 2, 3);
var b = new Point3D(1, 2, 3);
Console.WriteLine($"Point3D equal: {a == b}");

enum Status { Pending, Active, Closed }

[Flags]
enum Permissions { Read = 1, Write = 2, Execute = 4 }

record struct Point3D(int X, int Y, int Z);

public struct Point
{
    public int X { get; set; }
    public int Y { get; set; }
    public Point(int x, int y) { X = x; Y = y; }
    public double Distance(Point other) => Math.Sqrt(Math.Pow(X - other.X, 2) + Math.Pow(Y - other.Y, 2));
    public override string ToString() => $"({X}, {Y})";
}
