// جلسه ۱۹ — ارث‌بری

var animals = new Animal[]
{
    new Dog("گلدی"), new Cat("مورتی"), new Bird("چیکو")
};
foreach (var a in animals)
{
    a.Speak();              // polymorphism — هر کدام صدای خودش
    Console.WriteLine($"  → {a.Describe()}");
}

public class Animal
{
    public string Name { get; }
    public Animal(string name) => Name = name;
    public virtual void Speak() => Console.WriteLine($"{Name}: ...");
    public virtual string Describe() => $"حیوان: {Name}";
}

public class Dog : Animal
{
    public Dog(string name) : base(name) { }
    public override void Speak() => Console.WriteLine($"{Name}: واق‌واق!");
    public override string Describe() => $"سگ: {Name}";
}

public class Cat : Animal
{
    public Cat(string name) : base(name) { }
    public override void Speak() => Console.WriteLine($"{Name}: میو!");
    public override string Describe() => $"گربه: {Name}";
}

public class Bird : Animal
{
    public Bird(string name) : base(name) { }
    public override void Speak() => Console.WriteLine($"{Name}: چیپ!");
    public override string Describe() => $"پرنده: {Name}";
}
