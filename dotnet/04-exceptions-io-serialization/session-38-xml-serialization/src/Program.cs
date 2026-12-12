// جلسه ۳۸ — XML و Serialization
using System.Xml.Serialization;
using System.Text.Json;

var person = new Person { Name = "سارا", Age = 25, Password = "secret" };

// ۱. XmlSerializer
var serializer = new XmlSerializer(typeof(Person));
using var sw = new StringWriter();
serializer.Serialize(sw, person);
string xml = sw.ToString();
Console.WriteLine($"=== XML ===\n{xml}");

// ۲. Deserialize
using var sr = new StringReader(xml);
var p = (Person)serializer.Deserialize(sr)!;
Console.WriteLine($"\nDeserialized: {p.Name}, {p.Age}, Password={p.Password ?? "null"}");

// ۳. Collection
var people = new List<Person> { person, new() { Name = "علی", Age = 30 } };
var listSerializer = new XmlSerializer(typeof(List<Person>), new XmlRootAttribute("People"));
using var sw2 = new StringWriter();
listSerializer.Serialize(sw2, people);
Console.WriteLine($"\n=== List XML ===\n{sw2}");

// ۴. BinaryFormatter — منسوخ، فقط demo
// var bf = new BinaryFormatter();  // ⚠️ در .NET 8+ exception می‌دهد
// byte[] data = bf.Serialize(person);

// ۵. JSON در برابر XML
string json = JsonSerializer.Serialize(person);
Console.WriteLine($"\n=== JSON ===\n{json}");
Console.WriteLine($"XML size: {xml.Length} chars, JSON size: {json.Length} chars");

[XmlRoot("Person")]
public class Person
{
    [XmlElement("FullName")]
    public string Name { get; set; } = "";
    [XmlAttribute("age")]
    public int Age { get; set; }
    [XmlIgnore]
    public string Password { get; set; } = "";
}
