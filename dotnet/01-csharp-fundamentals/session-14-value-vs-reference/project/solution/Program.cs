// پاسخ پروژهٔ جلسه ۱۴
public class Product
{
    public string Name { get; set; } = "";
    public decimal Price { get; set; }
    public int Stock { get; set; }
}

public struct PriceTag
{
    public decimal Amount;
    public string Currency;
}

var p1 = new Product { Name = "Laptop", Price = 5000, Stock = 10 };
var p2 = p1;                    // ارجاع — همان آبجکت
p2.Stock = 0;
Console.WriteLine($"p1.Stock={p1.Stock} (۰ است — تغییر کرد)");

var pt1 = new PriceTag { Amount = 100, Currency = "USD" };
var pt2 = pt1;                  // کپی
pt2.Amount = 200;
Console.WriteLine($"pt1.Amount={pt1.Amount} (۱۰۰ است — کپی)");
