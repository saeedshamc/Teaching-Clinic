# جلسه ۴۶ — Nullable Reference Types

## اهداف یادگیری
- `string` در برابر `string?` را بفهمید
- `#nullable enable` و warningهای کامپایلر
- `!` (null-forgiving) و `??` با NRT
- best practiceهای NRT

## پیش‌نیازها
- جلسه ۱۳ (Nullable Value Types)

## مدت زمان پیشنهادی
۴۵ دقیقه

---

## ۱. NRT چیست؟

از C# 8: کامپایلر می‌تواند null بودن reference typeها را track کند.

```csharp
#nullable enable

string name = "Ali";        // non-nullable — نمی‌تواند null باشد
string? name2 = null;        // nullable — می‌تواند null باشد

// warning: possible null dereference
Console.WriteLine(name2.Length);   // ⚠️ CS8602

// safe
if (name2 != null) Console.WriteLine(name2.Length);
Console.WriteLine(name2?.Length ?? 0);
```

## ۲. Warningها

```csharp
string? maybeNull = GetName();

// CS8600: Converting null literal or possible null value to non-nullable type
string notNull = maybeNull;          // ⚠️

// CS8602: Dereference of possibly null reference
int len = maybeNull.Length;          // ⚠️

// CS8604: Possible null reference argument
Process(maybeNull);                   // ⚠️ اگر پارامتر non-nullable باشد

// CS8618: Non-nullable property must contain a non-null value when exiting constructor
class Person { public string Name { get; set; } }   // ⚠️
```

## ۳. Null-forgiving operator `!`

```csharp
string? maybeNull = GetName();
string value = maybeNull!;   // ! می‌گوید «من می‌دانم null نیست» — warning حذف

// خطرناک اگر واقعاً null باشد → NullReferenceException
```

## ۴. `??` و `??=`

```csharp
string? name = GetName();
string safe = name ?? "default";    // اگر null → default
name ??= "default";                  // اگر null → مقدار بده
```

## ۵. NRT در کلاس

```csharp
class Person
{
    public required string Name { get; set; }   // required — باید set شود
    public string? Nickname { get; set; }        // nullable
    public string Address { get; set; } = "";    // non-null با default
}
```

## ۶. NRT در Dictionary و collections

```csharp
Dictionary<string, string?> dict = new();
dict["key"] = null;                    // OK — value nullable
string? val = dict.GetValueOrDefault("key");  // string?

List<string?> list = new();
list.Add(null);                        // OK
```

## ۷. NRT و LINQ

```csharp
var names = people.Select(p => p.Name);           // IEnumerable<string?>
var validNames = names.Where(n => n != null);      // IEnumerable<string?> — هنوز nullable!
// برای non-nullable:
var validNames2 = names.OfType<string>();         // IEnumerable<string> — null حذف می‌شود
```

## ۸. Legacy code و NRT

```csharp
#nullable disable   // برای فایل‌های قدیمی
#nullable restore   // برگشت به enable
#nullable warnings   // فقط warning، بدون annotation
```

## خطاهای رایج
- `!` را بی‌دلیل استفاده می‌کنید → NullReferenceException پنهان
- NRT را در پروژهٔ قدیمی enable می‌کنید → warningهای زیاد → کم‌کم migrate کنید
- `string?` را به API که non-nullable می‌خواهد پاس می‌دهید → warning

## جمع‌بندی
- NRT برای null safety در reference typeها
- `?` برای nullable، `!` برای suppress warning
- `required` برای propertyهای اجباری
- جلسهٔ بعد: Record و init
