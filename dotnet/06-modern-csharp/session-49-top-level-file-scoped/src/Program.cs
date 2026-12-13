// جلسه ۴۹ — Top-level Statements

// top-level statements — بدون class Main
Console.WriteLine("=== Top-level Statements ===");

var person = new Person("Ali", 30);
Console.WriteLine($"Person: {person}");

var numbers = new List<int> { 1, 2, 3, 4, 5 };
Console.WriteLine($"Sum: {numbers.Sum()}");

// محلی function
static int Factorial(int n) => n <= 1 ? 1 : n * Factorial(n - 1);
Console.WriteLine($"5! = {Factorial(5)}");

// async top-level
await Task.Delay(10);
Console.WriteLine("Async delay done");

// return code
return 0;

// type declarations بعد از top-level — مجاز
public record Person(string Name, int Age);
