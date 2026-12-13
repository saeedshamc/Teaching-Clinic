using System.Net;
using System.Net.Http.Json;
using DotNet.Testcontainers.Builders;
using DotNet.Testcontainers.Containers;
using Microsoft.AspNetCore.Hosting;
using Microsoft.AspNetCore.Mvc.Testing;
using Microsoft.EntityFrameworkCore;
using Microsoft.Extensions.DependencyInjection;
using OrderApi127.Data;
using OrderApi127.Models;
using Testcontainers.MsSql;
using Xunit;

namespace OrderApi127.Tests;

public class SqlServerContainerFixture : IAsyncLifetime
{
    private readonly MsSqlContainer _msSql = new MsSqlBuilder()
        .WithImage("mcr.microsoft.com/mssql/server:2022-latest")
        .Build();

    public string ConnectionString => _msSql.GetConnectionString();

    public async Task InitializeAsync() => await _msSql.StartAsync();
    public async Task DisposeAsync() => await _msSql.DisposeAsync();
}

public class OrderApiFactory : WebApplicationFactory<Program>
{
    private readonly SqlServerContainerFixture _fixture;
    public OrderApiFactory(SqlServerContainerFixture fixture) => _fixture = fixture;

    protected override void ConfigureWebHost(IWebHostBuilder builder)
    {
        builder.ConfigureServices(services =>
        {
            var descriptor = services.SingleOrDefault(
                d => d.ServiceType == typeof(DbContextOptions<AppDbContext>));
            services.Remove(descriptor);
            services.AddDbContext<AppDbContext>(options =>
                options.UseSqlServer(_fixture.ConnectionString));
        });
    }
}

public class OrderApiTests : IClassFixture<SqlServerContainerFixture>, IAsyncLifetime
{
    private readonly SqlServerContainerFixture _fixture;
    private OrderApiFactory? _factory;
    private HttpClient? _client;

    public OrderApiTests(SqlServerContainerFixture fixture) => _fixture = fixture;

    public async Task InitializeAsync()
    {
        _factory = new OrderApiFactory(_fixture);
        _client = _factory.CreateClient();

        // Ensure database is created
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
        var order = new Order { CustomerName = "Test Customer", Total = 99.99m };
        var response = await _client!.PostAsJsonAsync("/api/orders", order);

        Assert.Equal(HttpStatusCode.Created, response.StatusCode);
        var created = await response.Content.ReadFromJsonAsync<Order>();
        Assert.NotNull(created);
        Assert.Equal("Test Customer", created.CustomerName);
        Assert.True(created.Id > 0);
    }

    [Fact]
    public async Task GetAllOrders_ReturnsOrders()
    {
        var response = await _client!.GetAsync("/api/orders");
        response.EnsureSuccessStatusCode();

        var orders = await response.Content.ReadFromJsonAsync<List<Order>>();
        Assert.NotNull(orders);
    }

    [Fact]
    public async Task GetOrderById_ExistingId_ReturnsOrder()
    {
        // Create first
        var order = new Order { CustomerName = "Find Me", Total = 10m };
        var createResponse = await _client!.PostAsJsonAsync("/api/orders", order);
        var created = await createResponse.Content.ReadFromJsonAsync<Order>();

        // Then get
        var response = await _client!.GetAsync($"/api/orders/{created!.Id}");
        response.EnsureSuccessStatusCode();

        var result = await response.Content.ReadFromJsonAsync<Order>();
        Assert.Equal("Find Me", result!.CustomerName);
    }
}
