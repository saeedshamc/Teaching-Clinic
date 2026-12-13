# جلسه ۴۸ — Pattern Matching

## اهداف یادگیری
- `is` pattern برای type check
- `switch` expression برای pattern matching
- property pattern و relational pattern
- `when` clause در switch

## پیش‌نیازها
- جلسهٔ ۴۷

## مدت زمان پیشنهادی
۴۰ دقیقه

---

## ۱. Type Pattern

```csharp
object obj = "hello";

if (obj is string s)
{
    Console.WriteLine($"String: {s}");
}
else if (obj is int i)
{
    Console.WriteLine($"Int: {i}");
}
```

## ۲. Switch Expression

```csharp
string Describe(object obj) => obj switch
{
    string s => $"String: {s}",
    int i when i > 0 => $"Positive int: {i}",
    int i => $"Non-positive int: {i}",
    double d => $"Double: {d}",
    null => "Null",
    _ => "Unknown"   // discard — default
};
```

## ۳. Property Pattern

```csharp
record Person(string Name, int Age);

bool IsAdult(Person p) => p is { Age: >= 18 };           // Age >= 18
bool IsNamedAli(Person p) => p is { Name: "Ali" };
bool IsValid(Person p) => p is { Name: not null, Age: > 0 };

// nested
record Order(int Id, Customer Customer);
record Customer(string Name);
bool IsAliOrder(Order o) => o is { Customer: { Name: "Ali" } };
```

## ۴. Relational Pattern

```csharp
int Classify(int score) => score switch
{
    < 0 => "Invalid",
    < 50 => "Fail",
    < 70 => "Pass",
    < 90 => "Good",
    _ => "Excellent"
};
```

## ۵. Logical Pattern

```csharp
bool IsEven(int n) => n is > 0 and not 0;
bool IsSpecial(int n) => n is 42 or 100;
bool IsInRange(int n) => n is >= 10 and <= 20;
```

## ۶. List Pattern (C# 11)

```csharp
int[] nums = { 1, 2, 3 };
bool IsThreeElements(int[] arr) => arr is [_, _, _];
bool StartsWithOne(int[] arr) => arr is [1, ..];
bool EndsWithThree(int[] arr) => arr is [.., 3];
bool HasTwoMiddle(int[] arr) => arr is [_, 2, _, ..];
```

## ۷. when Clause

```csharp
string Classify(Person p) => p switch
{
    { Age: < 18 } => "Minor",
    { Age: >= 18 } p when p.Name.StartsWith("Dr") => "Doctor",
    { Age: >= 18 } => "Adult",
    _ => "Unknown"
};
```

## ۸. var Pattern و Declaration

```csharp
// var — همیشه match می‌شود
if (obj is var x) Console.WriteLine(x);

// type + var — type check + assign
if (obj is string str) Console.WriteLine(str);
```

## خطاهای رایج
- ترتیب patternها — specific قبل از general
- `null` را در switch expression فراموش کردن
- `_` discard را با `default` اشتباه می‌گیرید — `_` در pattern match همه‌چیز را می‌گیرد

## جمع‌بندی
- `is` برای type/property check
- `switch` expression برای branching تمیز
- relational برای range check
- list pattern برای arrays
- جلسهٔ بعد: Top-level و File-scoped
