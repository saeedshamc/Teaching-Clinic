// پاسخ پروژهٔ جلسه ۶۴ — E-commerce Relations
using Microsoft.EntityFrameworkCore;

var options = new DbContextOptionsBuilder<ShopContext>()
    .UseInMemoryDatabase("shop")
    .Options;

await using var db = new ShopContext(options);

var customer = new Customer { Name = "Ali", Email = "ali@test.com" };
var product = new Product { Name = "Laptop", Price = 1500m };
var order = new Order { Customer = customer };
order.Items.Add(new OrderItem { Product = product, Quantity = 1, UnitPrice = 1500m });

db.Customers.Add(customer);
await db.SaveChangesAsync();

var orders = await db.Orders
    .Include(o => o.Customer)
    .Include(o => o.Items)
    .ThenInclude(i => i.Product)
    .ToListAsync();

foreach (var o in orders)
    Console.WriteLine($"{o.Customer.Name}: {o.Items.Count} items, Total: {o.Items.Sum(i => i.UnitPrice * i.Quantity):C}");

public class ShopContext : DbContext
{
    public ShopContext(DbContextOptions<ShopContext> options) : base(options) { }
    public DbSet<Customer> Customers => Set<Customer>();
    public DbSet<Order> Orders => Set<Order>();
    public DbSet<OrderItem> OrderItems => Set<OrderItem>();
    public DbSet<Product> Products => Set<Product>();
}

public class Customer { public int Id { get; set; } public string Name { get; set; } = ""; public string Email { get; set; } = ""; public List<Order> Orders { get; set; } = new(); }
public class Order { public int Id { get; set; } public int CustomerId { get; set; } public Customer Customer { get; set; } = null!; public List<OrderItem> Items { get; set; } = new(); }
public class OrderItem { public int Id { get; set; } public int OrderId { get; set; } public Order Order { get; set; } = null!; public int ProductId { get; set; } public Product Product { get; set; } = null!; public int Quantity { get; set; } public decimal UnitPrice { get; set; } }
public class Product { public int Id { get; set; } public string Name { get; set; } = ""; public decimal Price { get; set; } }
