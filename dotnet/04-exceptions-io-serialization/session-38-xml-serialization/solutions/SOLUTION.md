# پاسخ تمرین‌های جلسه ۳۸

## آسان
1. `[XmlAttribute("age")] public int Age{get;set;}` و `[XmlElement("FullName")]`
2. `serializer.Serialize(sw,obj)` و `serializer.Deserialize(sr)`
3. `[XmlIgnore] public string Password{get;set;}`

## متوسط
4. `new XmlSerializer(typeof(List<Person>),new XmlRootAttribute("People"))`
5. XML معمولاً ۲-۳ برابر JSON بزرگ‌تر است.

## سخت
```csharp
[DataContract] public class Order{[DataMember]public int Id{get;set;}[DataMember]public List<Item> Items{get;set;}}
// یا XmlSerializer با nested classes — هر دو کار می‌کنند، JSON ساده‌تر است.
```
