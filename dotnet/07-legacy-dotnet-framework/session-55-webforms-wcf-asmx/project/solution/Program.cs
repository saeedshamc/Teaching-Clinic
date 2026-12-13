// پاسخ پروژهٔ جلسه ۵۵ — WCF → Web API migration
// این کد modern ASP.NET Core Web API pattern را نشان می‌دهد

// WCF Contract (legacy)
/*
[ServiceContract]
public interface IOrderService
{
    [OperationContract] Order GetOrder(int id);
    [OperationContract] List<Order> GetOrders();
    [OperationContract] void CreateOrder(Order order);
}
*/

// Modern Web API Controller (equivalent)
public class OrderService
{
    private readonly List<Order> _orders = new();

    public Order? GetOrder(int id) => _orders.FirstOrDefault(o => o.Id == id);
    public List<Order> GetOrders() => _orders;
    public void CreateOrder(Order order) => _orders.Add(order);
}

var service = new OrderService();
service.CreateOrder(new Order(1, "Laptop", 1500m));
service.CreateOrder(new Order(2, "Mouse", 50m));

Console.WriteLine($"Total orders: {service.GetOrders().Count}");
Console.WriteLine($"Order 1: {service.GetOrder(1)}");

public record Order(int Id, string Title, decimal Price);
