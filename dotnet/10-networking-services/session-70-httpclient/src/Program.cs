// جلسه ۷۰ — HttpClient (demo با jsonplaceholder)
using System.Net.Http.Json;
using System.Text.Json;

Console.WriteLine("=== HttpClient Demo ===");

using var client = new HttpClient();
client.BaseAddress = new Uri("https://jsonplaceholder.typicode.com/");
client.DefaultRequestHeaders.Add("Accept", "application/json");

// GET
try
{
    var users = await client.GetFromJsonAsync<List<JsonElement>>("users?_limit=3");
    Console.WriteLine($"Fetched {users?.Count} users");
    foreach (var u in users?.Take(3) ?? Enumerable.Empty<JsonElement>())
        Console.WriteLine($"  {u.GetProperty("name").GetString()}");
}
catch (Exception ex)
{
    Console.WriteLine($"Network error (offline?): {ex.Message}");
    Console.WriteLine("در محیط بدون internet این بخش skip می‌شود");
}

// POST demo (local — بدون network)
Console.WriteLine("\n=== POST Pattern ===");
var user = new { name = "Ali", age = 30 };
var json = JsonSerializer.Serialize(user);
Console.WriteLine($"POST body: {json}");
Console.WriteLine("var response = await client.PostAsJsonAsync(\"users\", user);");
