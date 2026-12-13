# جلسه ۷۰ — HttpClient

## اهداف یادگیری
- HttpClient برای HTTP requests
- GET/POST/PUT/DELETE
- JSON serialization با System.Text.Json
- IHttpClientFactory برای DI
- Cancellation و timeout

## پیش‌نیازها
- جلسهٔ ۶۹

## مدت زمان پیشنهادی
۴۵ دقیقه

---

## ۱. Basic HttpClient

```csharp
using var client = new HttpClient();
client.BaseAddress = new Uri("https://api.example.com/");

// GET
var response = await client.GetAsync("users");
response.EnsureSuccessStatusCode();
var json = await response.Content.ReadAsStringAsync();

// POST با JSON
var user = new User { Name = "Ali", Age = 30 };
var content = new StringContent(
    JsonSerializer.Serialize(user),
    Encoding.UTF8,
    "application/json");
var response2 = await client.PostAsync("users", content);
```

## ۲. Typed HTTP Client

```csharp
// Model برای deserialization
public record User(int Id, string Name, int Age);

// GET با deserialization
var users = await client.GetFromJsonAsync<List<User>>("users");

// POST با JSON
var response = await client.PostAsJsonAsync("users", new User { Name = "Ali", Age = 30 });
```

## ۳. HttpClientFactory — DI

```csharp
// Program.cs
builder.Services.AddHttpClient<IUserApi, UserApi>(client =>
{
    client.BaseAddress = new Uri("https://api.example.com/");
    client.DefaultRequestHeaders.Add("Accept", "application/json");
});

// Service
public class UserApi : IUserApi
{
    private readonly HttpClient _client;
    public UserApi(HttpClient client) => _client = client;

    public async Task<List<User>> GetUsersAsync() =>
        await _client.GetFromJsonAsync<List<User>>("users") ?? new();
}
```

## ۴. Headers و Auth

```csharp
client.DefaultRequestHeaders.Authorization =
    new AuthenticationHeaderValue("Bearer", token);

client.DefaultRequestHeaders.Add("X-API-Key", "secret");
```

## ۵. Error Handling

```csharp
var response = await client.GetAsync("users");
if (response.IsSuccessStatusCode)
{
    var users = await response.Content.ReadFromJsonAsync<List<User>>();
}
else
{
    Console.WriteLine($"Error: {response.StatusCode}");
}
```

## ۶. Timeout و Cancellation

```csharp
client.Timeout = TimeSpan.FromSeconds(30);

using var cts = new CancellationTokenSource(TimeSpan.FromSeconds(10));
var response = await client.GetAsync("users", cts.Token);
```

## ۷. Best Practices

- `IHttpClientFactory` برای DI — جلوگیری از socket exhaustion
- `GetFromJsonAsync`/`PostAsJsonAsync` برای JSON
- `EnsureSuccessStatusCode` یا check `IsSuccessStatusCode`
- CancellationToken برای long-running requests

## ۸. HttpClient vs HttpWebRequest

- HttpClient = modern, async-first, recommended
- HttpWebRequest = obsolete — استفاده نکنید

## جمع‌بندی
- HttpClient برای REST APIs
- IHttpClientFactory برای production
- Typed clients با interfaces
- جلسهٔ بعد: Socket — TCP/UDP
