// جلسه ۳۷ — JSON
using System.Text.Json;
using System.Text.Json.Serialization;

var person = new Person { Name = "سارا احمدی", Age = 25, Password = "secret" };

// ۱. Serialize ساده
string json = JsonSerializer.Serialize(person);
Console.WriteLine($"Simple: {json}");

// ۲. با options
var options = new JsonSerializerOptions
{
    WriteIndented = true,
    PropertyNamingPolicy = JsonNamingPolicy.CamelCase,
    PropertyNameCaseInsensitive = true,
};
Console.WriteLine($"\nPretty:\n{JsonSerializer.Serialize(person, options)}");

// ۳. Deserialize
var back = JsonSerializer.Deserialize<Person>(json, options);
Console.WriteLine($"\nDeserialized: {back?.Name}, {back?.Age}");

// ۴. Collection
var people = new List<Person> { person, new() { Name = "علی", Age = 30 } };
string listJson = JsonSerializer.Serialize(people, options);
var listBack = JsonSerializer.Deserialize<List<Person>>(listJson, options);
Console.WriteLine($"\nList count: {listBack?.Count}");

// ۵. JsonDocument — بدون model
using var doc = JsonDocument.Parse(json);
Console.WriteLine($"\nVia JsonDocument: {doc.RootElement.GetProperty("Name").GetString()}");

// ۶. Dictionary
var scores = new Dictionary<string, int> { ["math"] = 18, ["physics"] = 15 };
Console.WriteLine($"Dict: {JsonSerializer.Serialize(scores)}");

public class Person
{
    [JsonPropertyName("full_name")]
    public string Name { get; set; } = "";
    public int Age { get; set; }
    [JsonIgnore]
    public string Password { get; set; } = "";
}
