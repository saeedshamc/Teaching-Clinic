// جلسه ۳۰ — LINQ پیشرفته
using System.Linq;

var orders = new[]
{
    new { Id = 1, Customer = "علی", Items = new[] { "Laptop", "Mouse" }, Total = 1025 },
    new { Id = 2, Customer = "سارا", Items = new[] { "Keyboard" }, Total = 50 },
    new { Id = 3, Customer = "رضا", Items = new[] { "Monitor", "Cable" }, Total = 300 },
};

// GroupBy — مشتری با بیشترین سفارش
Console.WriteLine("=== GroupBy Customer ===");
foreach (var g in orders.GroupBy(o => o.Customer))
    Console.WriteLine($"{g.Key}: {g.Count()} سفارش — {g.Sum(o => o.Total):C}");

// SelectMany — همه آیتم‌ها
Console.WriteLine("\n=== All Items ===");
Console.WriteLine(string.Join(", ", orders.SelectMany(o => o.Items)));

// Aggregate — مجموع با custom
Console.WriteLine($"\nTotal revenue: {orders.Aggregate(0m, (acc, o) => acc + o.Total):C}");

// Zip
var ids = new[] { 101, 102, 103 };
var names = new[] { "Order A", "Order B", "Order C" };
Console.WriteLine("\n=== Zip ===");
foreach (var z in ids.Zip(names, (id, name) => $"{id}:{name}")) Console.WriteLine(z);

// Chunk
var nums = Enumerable.Range(1, 10).ToArray();
Console.WriteLine("\n=== Chunk(3) ===");
foreach (var chunk in nums.Chunk(3)) Console.WriteLine(string.Join(", ", chunk));

// Append/Prepend
Console.WriteLine($"\nWith bounds: {string.Join(", ", nums.Append(0).Prepend(99).Take(5))}");
