# جلسه ۱۲۷ — Testcontainers

## اهداف یادگیری
- Testcontainers چیست
- Real database در tests
- Docker-based test infrastructure
- SqlServer container fixture
- Integration tests با real dependencies
- Cleanup و lifecycle management

## پیش‌نیازها
- جلسهٔ ۱۲۶
- Docker نصب‌شده

## مدت زمان پیشنهادی
۴۵ دقیقه

---

## ۱. Testcontainers چیست؟

Testcontainers = library برای اجرای real dependencies در Docker containers:

- Real databases (SQL Server, PostgreSQL, MySQL)
- Real services (Redis, RabbitMQ)
- Real infrastructure (Kafka, Elasticsearch)

## ۲. Setup

```bash
# Requires Docker running
# Install package
dotnet add package Testcontainers.MsSql
```

## ۳. Container Fixture

```csharp
public class SqlServerContainerFixture : IAsyncLifetime
{
    private readonly MsSqlContainer _msSql = new MsSqlBuilder()
        .WithImage("mcr.microsoft.com/mssql/server:2022-latest")
        .Build();

    public string ConnectionString => _msSql.GetConnectionString();

    public async Task InitializeAsync() => await _msSql.StartAsync();
    public async Task DisposeAsync() => await _msSql.DisposeAsync();
}
```

## ۴. WebApplicationFactory با Testcontainers

```csharp
public class OrderApiFactory : WebApplicationFactory<Program>
{
    private readonly SqlServerContainerFixture _fixture;
    public OrderApiFactory(SqlServerContainerFixture fixture) => _fixture = fixture;

    protected override void ConfigureWebHost(IWebHostBuilder builder)
    {
        builder.ConfigureServices(services =>
        {
            // Replace DbContext with container connection
            var descriptor = services.SingleOrDefault(
                d => d.ServiceType == typeof(DbContextOptions<AppDbContext>));
            services.Remove(descriptor);
            services.AddDbContext<AppDbContext>(options =>
                options.UseSqlServer(_fixture.ConnectionString));
        });
    }
}
```

## ۵. Test Class با Fixtures

```csharp
public class OrderApiTests : IClassFixture<SqlServerContainerFixture>, IAsyncLifetime
{
    private readonly SqlServerContainerFixture _fixture;
    private OrderApiFactory? _factory;
    private HttpClient? _client;

    public async Task InitializeAsync()
    {
        _factory = new OrderApiFactory(_fixture);
        _client = _factory.CreateClient();

        // Ensure database created
        using var scope = _factory.Services.CreateScope();
        var db = scope.ServiceProvider.GetRequiredService<AppDbContext>();
        await db.Database.EnsureCreatedAsync();
    }

    public async Task DisposeAsync()
    {
        _client?.Dispose();
        _factory?.Dispose();
    }

    [Fact]
    public async Task CreateOrder_ValidData_ReturnsCreated()
    {
        var order = new Order { CustomerName = "Test", Total = 99.99m };
        var response = await _client!.PostAsJsonAsync("/api/orders", order);
        Assert.Equal(HttpStatusCode.Created, response.StatusCode);
    }
}
```

## 6. Available Containers

| Container | Package | Use |
|---|---|---|
| SQL Server | Testcontainers.MsSql | .NET apps |
| PostgreSQL | Testcontainers.PostgreSql | PostgreSQL |
| MySQL | Testcontainers.MySql | MySQL |
| Redis | Testcontainers.Redis | Caching |
| RabbitMQ | Testcontainers.RabbitMq | Messaging |

## 7. Container Lifecycle

```
InitializeAsync() → Start container → Run tests → DisposeAsync() → Stop container
```

Containers are started once per test class (IClassFixture) and shared across tests.

## 8. Best Practices

- Use IClassFixture for container sharing
- EnsureCreatedAsync for schema setup
- Clean up in DisposeAsync
- Use unique database names per test run
- Don't run too many containers in parallel
- Consider test execution time

## 9. پروژهٔ این جلسه

- OrderApi با EF Core + SQL Server
- Testcontainers SQL Server fixture
- Integration tests با real database
- Container lifecycle management

## جمع‌بندی
- Testcontainers = real deps in Docker
- IClassFixture = shared container
- WebApplicationFactory = in-memory app
- Real database = high confidence
- جلسهٔ بعد: TDD
