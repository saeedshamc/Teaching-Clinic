// پاسخ پروژهٔ جلسه ۱۵
enum Category { Electronics, Food, Clothing }

record Product(Guid Id, string Name, decimal Price, DateTime Produced, Category Cat);

var products = new List<Product>
{
    new(Guid.NewGuid(), "Laptop", 1200.50m, DateTime.Now.AddDays(-30), Category.Electronics),
    new(Guid.NewGuid(), "Bread", 1.25m, DateTime.Now.AddDays(-1), Category.Food),
    new(Guid.NewGuid(), "T-Shirt", 15.99m, DateTime.Now.AddDays(-10), Category.Clothing),
};

Console.WriteLine("{0,-8} {1,-12} {2,10} {3,-12} {4}", "ID", "Name", "Price", "Produced", "Cat");
foreach (var p in products)
    Console.WriteLine($"{p.Id.ToString()[..8],-8} {p.Name,-12} {p.Price,10:C} {p.Produced:yyyy-MM-dd} {p.Cat}");

Console.WriteLine($"\nمجموع ارزش: {products.Sum(p => p.Price):C}");
