// جلسه ۲۰ — Polymorphism

Animal[] animals = { new Dog { Name = "گلدی" }, new Cat { Name = "مورتی" }, new Bird { Name = "چیکو" } };

// ۱. Upcasting — همه به Animal
foreach (Animal a in animals) a.Speak();

// ۲. Downcasting با is/as
foreach (var a in animals)
{
    if (a is Dog d) Console.WriteLine($"  → {d.Name} سگ است، NDV: {d.BarkCount}");
    else if (a is Cat c) Console.WriteLine($"  → {c.Name} گربه است");
    else Console.WriteLine($"  → {a.Name} نوع دیگر");
}

// ۳. method hiding — new در برابر override
Base b = new Derived();
Console.WriteLine($"override با Base ref: {ShowAsBase(b)}");   // Derived (dynamic dispatch)
HiddenBase hb = new HiddenDerived();
Console.WriteLine($"hiding با Base ref: {hb.Show()}");          // HiddenBase — new polymorphism نمی‌کند
HiddenDerived hd = new HiddenDerived();
Console.WriteLine($"hiding با Derived ref: {hd.Show()}");       // HiddenDerived

// ۴. abstract
Shape[] shapes = { new Circle { R = 2 }, new Rectangle { W = 3, H = 4 } };
Console.WriteLine($"مجموع مساحت: {shapes.Sum(s => s.Area()):F2}");

static string ShowAsBase(Base x) => x.Show();

public class Base { public virtual string Show() => "Base"; }
public class Derived : Base { public override string Show() => "Derived"; }
public class HiddenBase { public string Show() => "HiddenBase"; }
public class HiddenDerived : HiddenBase { public new string Show() => "HiddenDerived"; }

public abstract class Shape { public abstract double Area(); }
public class Circle : Shape { public double R { get; set; } public override double Area() => Math.PI * R * R; }
public class Rectangle : Shape { public double W { get; set; } public double H { get; set; } public override double Area() => W * H; }

public class Animal { public string Name { get; set; } = ""; public virtual void Speak() => Console.WriteLine($"{Name}: ..."); }
public class Dog : Animal { public int BarkCount => 3; public override void Speak() => Console.WriteLine($"{Name}: واق‌واق!"); }
public class Cat : Animal { public override void Speak() => Console.WriteLine($"{Name}: میو!"); }
public class Bird : Animal { public override void Speak() => Console.WriteLine($"{Name}: چیپ!"); }
