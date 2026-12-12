# پاسخ تمرین‌های جلسه ۳۷

## آسان
1. `JsonSerializer.Serialize(p)` و `Deserialize<Person>(json)`
2. `new JsonSerializerOptions{WriteIndented=true,PropertyNamingPolicy=JsonNamingPolicy.CamelCase}`
3. `[JsonIgnore] public string Password{get;set;}`

## متوسط
4. `JsonSerializer.Serialize(list)` و `Dictionary<string,int>` مستقیم کار می‌کند.
5. `using var doc=JsonDocument.Parse(json); doc.RootElement.GetProperty("x").GetString()`

## سخت
```csharp
[JsonSerializable(typeof(Person))]
public partial class AppJsonContext : JsonSerializerContext {}
// استفاده: JsonSerializer.Serialize(p, AppJsonContext.Default.Person)
```
