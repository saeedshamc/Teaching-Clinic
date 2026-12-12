# جلسه ۳۸ — XML و Serialization

## اهداف یادگیری
- `XmlSerializer` برای serialize/deserialize XML
- `DataContractSerializer` را بشناسید
- `BinaryFormatter` منسوخ را درک کنید
- JSON در برابر XML را مقایسه کنید

## پیش‌نیازها
- جلسهٔ ۳۷

## مدت زمان پیشنهادی
۴۰ دقیقه

---

## ۱. XmlSerializer

```csharp
using System.Xml.Serialization;

var person = new Person { Name = "سارا", Age = 25 };

// serialize
var serializer = new XmlSerializer(typeof(Person));
using var sw = new StringWriter();
serializer.Serialize(sw, person);
Console.WriteLine(sw.ToString());
// <?xml version="1.0"?>
// <Person><Name>سارا</Name><Age>25</Age></Person>

// deserialize
using var sr = new StringReader(xml);
var p = (Person)serializer.Deserialize(sr)!;
```

## ۲. XmlSerializer با attribute

```csharp
public class Person
{
    [XmlElement("FullName")]     // نام element متفاوت
    public string Name { get; set; } = "";

    [XmlAttribute("age")]          // به‌جای element، attribute
    public int Age { get; set; }

    [XmlIgnore]                     // serialize نمی‌شود
    public string Password { get; set; } = "";
}
```

خروجی: `<Person age="25"><FullName>سارا</FullName></Person>`

## ۳. BinaryFormatter — منسوخ ⚠️

```csharp
// ❌ منسوخ — در .NET 5+ obsolete، در .NET 8+ خطا می‌دهد
var formatter = new BinaryFormatter();
byte[] data = formatter.Serialize(obj);   // امنیت: RCE vulnerability!
```

**چرا منسوخ؟** BinaryFormatter می‌تواند object arbitrary deserialize کند → remote code execution. جایگزین: `System.Text.Json`, `MessagePack`, `Protobuf`.

## ۴. DataContractSerializer

برای WCF و سرویس‌های قدیمی — هنوز استفاده می‌شود:

```csharp
using System.Runtime.Serialization;
using System.Runtime.Serialization.Json;   // DataContractJsonSerializer
```

## ۵. XML در برابر JSON

| XML | JSON |
|---|---|
| verbose | compact |
| attribute + element | فقط key-value |
| schema (XSD) | informal |
| قدیمی‌تر | مدرن‌تر |
| برای enterprise قدیمی | برای web/API جدید |

## ۶. XML برای config

```xml
<!-- appsettings.xml -->
<configuration>
  <appSettings>
    <add key="ApiKey" value="..."/>
  </appSettings>
</configuration>
```

در .NET Core: `Microsoft.Extensions.Configuration.Xml`

## خطاهای رایج
- `BinaryFormatter` → امنیت — هرگز استفاده نکنید
- XmlSerializer بدون parameterless constructor → خطا
- XML namespace → ممکن است اضافه شود — با `[XmlRoot(Namespace="...")]` کنترل کنید
- case-sensitive در deserialize

## جمع‌بندی
- XmlSerializer برای XML legacy
- BinaryFormatter منسوخ — هرگز
- JSON برای دادهٔ جدید، XML برای سازگاری legacy
- جلسهٔ بعد: فاز ۳ — Async و Concurrency
