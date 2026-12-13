# جلسه ۱۲۶ — Integration Testing

## اهداف یادگیری
- Integration testing چیست
- WebApplicationFactory
- HTTP-level testing
- IClassFixture برای shared setup
- Testing API endpoints end-to-end
- Test database strategies

## پیش‌نیازها
- جلسات ۱۲۳–۱۲۵

## مدت زمان پیشنهادی
۴۵ دقیقه

---

## ۱. Unit vs Integration Tests

| Type | Scope | Speed | Dependencies |
|---|---|---|---|
| **Unit** | Single class/method | Fast | Mocked |
| **Integration** | Multiple components | Slower | Real/near-real |

## ۲. WebApplicationFactory

`Microsoft.AspNetCore.Mvc.Testing` — boots the real app in-memory:

```csharp
public class PatientApiTests : IClassFixture<WebApplicationFactory<Program>>
{
    private readonly HttpClient _client;

    public PatientApiTests(WebApplicationFactory<Program> factory)
    {
        _client = factory.CreateClient();
    }
}
```

## ۳. Testing Endpoints

```csharp
[Fact]
public async Task GetPatients_ReturnsAllPatients()
{
    var response = await _client.GetAsync("/api/patients");
    response.EnsureSuccessStatusCode();

    var patients = await response.Content.ReadFromJsonAsync<List<Patient>>();
    Assert.NotNull(patients);
    Assert.True(patients.Count >= 2);
}
```

## ۴. Status Code Assertions

```csharp
Assert.Equal(HttpStatusCode.OK, response.StatusCode);
Assert.Equal(HttpStatusCode.NotFound, response.StatusCode);
Assert.Equal(HttpStatusCode.Created, response.StatusCode);
Assert.Equal(HttpStatusCode.BadRequest, response.StatusCode);
```

## ۵. POST/PUT/DELETE Testing

```csharp
// POST
var response = await _client.PostAsJsonAsync("/api/patients", newPatient);
Assert.Equal(HttpStatusCode.Created, response.StatusCode);

// PUT
var response = await _client.PutAsJsonAsync($"/api/patients/{id}", updatedPatient);

// DELETE
var response = await _client.DeleteAsync($"/api/patients/{id}");
Assert.Equal(HttpStatusCode.NoContent, response.StatusCode);
```

## 6. Customizing the Factory

```csharp
public class CustomWebApplicationFactory : WebApplicationFactory<Program>
{
    protected override void ConfigureWebHost(IWebHostBuilder builder)
    {
        builder.ConfigureServices(services =>
        {
            // Replace services for testing
            var descriptor = services.SingleOrDefault(
                d => d.ServiceType == typeof(DbContextOptions<AppDbContext>));
            services.Remove(descriptor);
            services.AddDbContext<AppDbContext>(options =>
                options.UseInMemoryDatabase("TestDb"));
        });
    }
}
```

## 7. IClassFixture vs ICollectionFixture

| Fixture | Scope | Use |
|---|---|---|
| `IClassFixture<T>` | Per test class | Shared setup per class |
| `ICollectionFixture<T>` | Per test collection | Shared across classes |

## 8. Test Database Strategies

| Strategy | Use |
|---|---|
| In-memory DB | Fast, no setup |
| SQLite in-memory | Real SQL, fast |
| Testcontainers | Real DB in Docker |
| Separate test DB | Production-like |

## 9. Best Practices

- Test the full request pipeline
- Use real HTTP calls via HttpClient
- Share factory via IClassFixture
- Override services for test DB
- Test happy path + error cases
- Keep integration tests focused

## 10. پروژهٔ این جلسه

- PatientApi with minimal endpoints
- WebApplicationFactory integration tests
- CRUD endpoint testing
- Status code verification

## جمع‌بندی
- Integration tests = full pipeline
- WebApplicationFactory = in-memory app
- IClassFixture = shared setup
- Test real HTTP behavior
- جلسهٔ بعد: Testcontainers
