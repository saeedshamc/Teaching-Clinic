# جلسه ۳۷ — JSON با System.Text.Json

## اهداف یادگیری
- `JsonSerializer` برای serialize/deserialize
- `JsonSerializerOptions` برای تنظیمات
- Attributeهای JsonPropertyName و JsonIgnore

## پیش‌نیازها
- جلسهٔ ۳۶

## مدت زمان پیشنهادی
۴۰ دقیقه

---

## ۱. Serialize و Deserialize

```csharp
using System.Text.Json;

var person = new Person { Name = "سارا", Age = 25 };
string json = JsonSerializer.Serialize(person);
Console.WriteLine(json);   // {"Name":"سارا","Age":25}

var back = JsonSerializer.Deserialize<Person>(json);
```

## ۲. JsonSerializerOptions

```csharp
var options = new JsonSerializerOptions
{
    WriteIndented = true,              // فرمت خوانا
    PropertyNamingPolicy = JsonNamingPolicy.CamelCase,  // camelCase
    PropertyNameCaseInsensitive = true,                  // case-insensitive
};

string json = JsonSerializer.Serialize(person, options);
var p = JsonSerializer.Deserialize<Person>(json, options);
```

## ۳. Attributeها

```csharp
public class Person
{
    [JsonPropertyName("full_name")]     // نام JSON متفاوت
    public string Name { get; set; } = "";

    [JsonIgnore]                          // این property serialize نمی‌شود
    public string Password { get; set; } = "";

    public int Age { get; set; }
}
```

## ۴. Collections

```csharp
var list = new List<Person> { ... };
string json = JsonSerializer.Serialize(list);
var back = JsonSerializer.Deserialize<List<Person>>(json);

// dictionary
var dict = new Dictionary<string, int> { ["a"] = 1 };
string dictJson = JsonSerializer.Serialize(dict);
```

## ۵. Anonymous types

```csharp
var data = new { Name = "Ali", Age = 30 };
string json = JsonSerializer.Serialize(data);
// {"Name":"Ali","Age":30}
```

## ۶. JsonDocument — برای خواندن بدون model

```csharp
using var doc = JsonDocument.Parse(json);
var root = doc.RootElement;
Console.WriteLine(root.GetProperty("Name").GetString());
Console.WriteLine(root.GetProperty("Age").GetInt32());
```

## Legacy: Json.NET (Newtonsoft)

```csharp
// Newtonsoft.Json — قدیمی‌تر ولی هنوز رایج
// Install-Package Newtonsoft.Json
string json = JsonConvert.SerializeObject(obj);
var obj = JsonConvert.DeserializeObject<T>(json);
```

System.Text.Json سریع‌تر و بخشی از .NET است — برای پروژه‌های جدید استفاده کنید.

## خطاهای رایج
- case-sensitive پیش‌فرض → `PropertyNameCaseInsensitive = true`
- `JsonException` روی JSON نامعتبر → try/catch
- circular reference → `ReferenceHandler.Preserve` یا ignore
- DateTime format → `JsonSerializerOptions` تنظیم کنید

## جمع‌بندی
- System.Text.Json برای JSON مدرن
- Options برای naming policy و indent
- Attribute برای کنترل دقیق
- جلسهٔ بعد: XML و Serialization
