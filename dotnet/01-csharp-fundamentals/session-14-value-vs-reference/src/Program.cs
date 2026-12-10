// جلسه ۱۴ — Value vs Reference Type

// Value type — کپی
int a = 5;
int b = a;
b = 10;
Console.WriteLine($"a={a} (باید 5 باشد), b={b}");

// Reference type — ارجاع
var p1 = new Person { Name = "Ali" };
var p2 = p1;
p2.Name = "Reza";
Console.WriteLine($"p1.Name={p1.Name} (باید Reza باشد — همان آبجکت)");

// struct — value type
var s1 = new Point(1, 2);
var s2 = s1;
s2.X = 99;
Console.WriteLine($"s1.X={s1.X} (باید 1 باشد — کپی)");

// pass by value در متد
static void Modify(int x) => x = 99;
int n = 5;
Modify(n);
Console.WriteLine($"n={n} (باید 5 باشد)");

// pass by ref
static void ModifyRef(ref int x) => x = 99;
ModifyRef(ref n);
Console.WriteLine($"n after ref={n} (باید 99 باشد)");

// boxing
int val = 42;
object boxed = val;
int unboxed = (int)boxed;
Console.WriteLine($"boxed type: {boxed.GetType()}, unboxed={unboxed}");

public class Person { public string Name { get; set; } = ""; }
public struct Point { public int X; public int Y; public Point(int x, int y) { X = x; Y = y; } }
