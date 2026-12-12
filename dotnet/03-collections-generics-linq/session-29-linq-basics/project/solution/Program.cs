// پاسخ پروژهٔ جلسه ۲۹
public record Product(int Id, string Name, string Category, decimal Price, int Stock);
public record Sale(int ProductId, int Quantity, DateTime Date);

var products = new List<Product>
{
    new(1, "Laptop", "Electronics", 1000, 5), new(2, "Mouse", "Electronics", 25, 50),
    new(3, "Bread", "Food", 2, 100), new(4, "Milk", "Food", 1.5m, 80),
    new(5, "T-Shirt", "Clothing", 20, 30),
};
var sales = new List<Sale>
{
    new(1, 2, DateTime.Now.AddDays(-1)), new(1, 1, DateTime.Now.AddDays(-2)),
    new(2, 10, DateTime.Now.AddDays(-1)), new(3, 50, DateTime.Now.AddDays(-1)),
    new(4, 30, DateTime.Now.AddDays(-3)), new(5, 5, DateTime.Now.AddDays(-1)),
};

// پرفروش‌ترین
var top = sales.GroupBy(s => s.ProductId)
    .Select(g => new { ProductId = g.Key, Qty = g.Sum(s => s.Quantity) })
    .OrderByDescending(x => x.Qty).Take(3);
Console.WriteLine("=== پرفروش‌ترین ===");
foreach (var t in top)
{
    var p = products.First(x => x.Id == t.ProductId);
    Console.WriteLine($"{p.Name}: {t.Qty} فروش");
}

// درآمد per category
Console.WriteLine("\n=== درآمد per دسته ===");
sales.GroupBy(s => products.First(p => p.Id == s.ProductId).Category)
    .Select(g => new { Cat = g.Key, Revenue = g.Sum(s => s.Quantity * products.First(p => p.Id == s.ProductId).Price) })
    .OrderByDescending(x => x.Revenue)
    .ToList().ForEach(x => Console.WriteLine($"{x.Cat}: {x.Revenue:C}"));

// موجودی کم
Console.WriteLine("\n=== موجودی کم (<10) ===");
products.Where(p => p.Stock < 10).ToList().ForEach(p => Console.WriteLine($"{p.Name}: {p.Stock}"));
