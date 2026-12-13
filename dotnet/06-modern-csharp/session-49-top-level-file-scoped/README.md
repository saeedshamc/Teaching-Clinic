# جلسه ۴۹ — Top-level Statements و File-scoped Namespace

## اهداف یادگیری
- top-level statements برای Program.cs ساده
- file-scoped namespace (`namespace X;`)
- `global using` برای imports سراسری

## پیش‌نیازها
- جلسهٔ ۴۸

## مدت زمان پیشنهادی
۳۵ دقیقه

---

## ۱. Top-level Statements

```csharp
// Program.cs — بدون class/Method Main
Console.WriteLine("Hello World");

int x = 5;
int y = 10;
Console.WriteLine($"Sum: {x + y}");

// توابع محلی بعد از statements
static int Add(int a, int b) => a + b;
Console.WriteLine($"Add: {Add(1, 2)}");
```

کامپایلر خودش `Main` می‌سازد — کد تمیزتر برای برنامه‌های کوچک.

## ۲. top-level

| top-level | traditional |
|---|---|
| console app کوچک | پروژه‌های بزرگ |
| script-like | چند class/file |
| learning/prototyping | enterprise |

برای پروژه‌های واقعی، `Program.cs` با `Main` یا minimal API بهتر است.

## ۳. File-scoped Namespace

```csharp
// قدیمی — block-scoped
namespace MyApp.Models
{
    public class Person { }
}

// جدید — file-scoped (C# 10)
namespace MyApp.Models;

public class Person { }
public class Customer { }
// همهٔ classها در این فایل در MyApp.Models هستند
```

## ۴. Global Using

```csharp
// GlobalUsings.cs
global using System;
global using System.Collections.Generic;
global using System.Linq;
global using System.Threading.Tasks;

// حالا در همهٔ فایل‌ها بدون using مجدد
var list = new List<int> { 1, 2, 3 };
```

## ۵. ImplicitUsings

```xml
<!-- App.csproj -->
<PropertyGroup>
  <ImplicitUsings>enable</ImplicitUsings>
</PropertyGroup>
```

```csharp
// بدون using — System, Collections.Generic, Linq, Threading.Tasks, etc. خودکار
var list = new List<int>();
Console.WriteLine("hi");
```

## ۶. ترکیب با records

```csharp
// Program.cs — top-level
var person = new Person("Ali", 30);
Console.WriteLine(person);

// Person.cs
namespace MyApp;

public record Person(string Name, int Age);
```

## ۷. Best Practice

- top-level برای console appهای کوچک و تست
- file-scoped namespace برای همهٔ فایل‌های جدید
- `global using` برای namespaceهای پرکاربرد
- `ImplicitUsings` در csproj

## خطاهای رایج
- top-level statements باید قبل از type declarations باشند
- `using` باید قبل از top-level statements باشد
- file-scoped namespace فقط یک بار در هر فایل

## جمع‌بندی
- top-level برای Program.cs ساده
- file-scoped namespace تمیزتر
- global using و ImplicitUsings برای imports کمتر
- جلسهٔ بعد: Primary Constructors و Collection Expressions
