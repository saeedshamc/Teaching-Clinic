// پاسخ پروژهٔ جلسه ۲۱
public interface IOrder { Guid Id { get; } decimal Total { get; } string Status { get; set; } }
public interface IShippable { string ShipTo { get; } void Ship(); }
public interface IRefundable { void Refund(); }
public interface IDigital { string DownloadUrl { get; } }

public class StandardOrder : IOrder, IShippable, IRefundable
{
    public Guid Id { get; } = Guid.NewGuid();
    public decimal Total { get; set; }
    public string Status { get; set; } = "Pending";
    public string ShipTo { get; set; } = "";
    public void Ship() { Status = "Shipped"; Console.WriteLine($"📦 ارسال به {ShipTo}"); }
    public void Refund() { Status = "Refunded"; Console.WriteLine("↩️ استرداد شد"); }
}

public class DigitalOrder : IOrder, IDigital, IRefundable
{
    public Guid Id { get; } = Guid.NewGuid();
    public decimal Total { get; set; }
    public string Status { get; set; } = "Pending";
    public string DownloadUrl { get; set; } = "";
    public void Refund() { Status = "Refunded"; }
}

public class OrderProcessor
{
    public void Process(IOrder order)
    {
        Console.WriteLine($"پردازش {order.GetType().Name} — {order.Total:C}");
        if (order is IShippable s) { s.ShipTo = "تهران"; s.Ship(); }
        else if (order is IDigital d) Console.WriteLine($"📥 دانلود: {d.DownloadUrl}");
        order.Status = "Done";
    }
}

var orders = new List<IOrder> { new StandardOrder { Total = 100 }, new DigitalOrder { Total = 50, DownloadUrl = "https://dl" } };
var proc = new OrderProcessor();
foreach (var o in orders) proc.Process(o);
