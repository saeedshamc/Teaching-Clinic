// پاسخ پروژهٔ جلسه ۳۸
using System.Xml.Serialization;
using System.Text.Json;

var person = new Person { Name = "سارا", Age = 25, Email = "s@x.com" };

// JSON
var jsonOpts = new JsonSerializerOptions { WriteIndented = true };
string json = JsonSerializer.Serialize(person, jsonOpts);

// XML
var xmlSer = new XmlSerializer(typeof(Person));
using var sw = new StringWriter();
xmlSer.Serialize(sw, person);
string xml = sw.ToString();

Console.WriteLine($"=== JSON ({json.Length} chars) ===\n{json}");
Console.WriteLine($"=== XML ({xml.Length} chars) ===\n{xml}");

// Deserialize each
var jsonBack = JsonSerializer.Deserialize<Person>(json);
using var sr = new StringReader(xml);
var xmlBack = (Person)xmlSer.Deserialize(sr)!;
Console.WriteLine($"\nJSON roundtrip: {jsonBack?.Name}");
Console.WriteLine($"XML roundtrip: {xmlBack.Name}");

[XmlRoot("Person")]
public class Person
{
    [XmlElement("Name")] public string Name { get; set; } = "";
    [XmlAttribute("age")] public int Age { get; set; }
    [XmlElement("Email")] public string Email { get; set; } = "";
}
