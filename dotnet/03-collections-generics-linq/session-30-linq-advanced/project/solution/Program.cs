// پاسخ پروژهٔ جلسه ۳۰
public record Customer(int Id, string Name);
public record Order(int Id, int CustomerId, DateTime Date);
public record OrderItem(int OrderId, int ProductId, int Qty, decimal Price);
public record Product(int Id, string Name, string Category);

var customers = new[] { new Customer(1,"علی"), new Customer(2,"سارا"), new Customer(3,"رضا") };
var orders = new[] { new Order(10,1,DateTime.Now.AddDays(-1)), new Order(11,2,DateTime.Now.AddDays(-2)), new Order(12,1,DateTime.Now.AddDays(-3)) };
var items = new[] { new OrderItem(10,100,2,500), new OrderItem(10,101,1,25), new OrderItem(11,100,1,500), new OrderItem(12,102,3,50) };
var products = new[] { new Product(100,"Laptop","Elec"), new Product(101,"Mouse","Elec"), new Product(102,"Cable","Elec") };

// Top مشتری‌ها
Console.WriteLine("=== Top مشتری‌ها ===");
orders.Join(customers, o => o.CustomerId, c => c.Id, (o, c) => new { c.Name, o.Id })
    .Join(items, x => x.Id, i => i.OrderId, (x, i) => new { x.Name, Revenue = i.Qty * i.Price })
    .GroupBy(x => x.Name)
    .Select(g => new { Name = g.Key, Spent = g.Sum(x => x.Revenue) })
    .OrderByDescending(x => x.Spent)
    .ToList().ForEach(x => Console.WriteLine($"{x.Name}: {x.Spent:C}"));

// Top محصولات
Console.WriteLine("\n=== Top محصولات ===");
items.Join(products, i => i.ProductId, p => p.Id, (i, p) => new { p.Name, i.Qty })
    .GroupBy(x => x.Name)
    .Select(g => new { Name = g.Key, Sold = g.Sum(x => x.Qty) })
    .OrderByDescending(x => x.Sold)
    .ToList().ForEach(x => Console.WriteLine($"{x.Name}: {x.Sold} فروش"));
