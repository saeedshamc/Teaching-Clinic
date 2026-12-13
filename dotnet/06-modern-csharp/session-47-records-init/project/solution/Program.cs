// پاسخ پروژهٔ جلسه ۴۷
public record Address(string Street, string City, string Zip);
public record Customer(string Name, string Email, Address? ShippingAddress);
public record OrderItem(string ProductName, int Quantity, decimal UnitPrice)
{
    public decimal Total => Quantity * UnitPrice;
}
public record Order(int Id, Customer Customer, List<OrderItem> Items, string Status = "Pending")
{
    public decimal Total => Items.Sum(i => i.Total);
    public Order WithStatus(string newStatus) => this with { Status = newStatus };
    public Order AddItem(OrderItem item) => this with { Items = Items.Append(item).ToList() };
}
public record struct Money(decimal Amount, string Currency);

var customer = new Customer("علی", "a@b.com", new Address("ولیعصر", "تهران", "12345"));
var order = new Order(1, customer, new()
{
    new("Laptop", 1, 1000m), new("Mouse", 2, 25m)
});

Console.WriteLine($"Order {order.Id}: {order.Customer.Name}");
Console.WriteLine($"Items: {order.Items.Count}, Total: {order.Total:C}");
Console.WriteLine($"Status: {order.Status}");

var shipped = order.WithStatus("Shipped");
Console.WriteLine($"After ship: {shipped.Status} (original: {order.Status})");

var updated = order.AddItem(new("Keyboard", 1, 50m));
Console.WriteLine($"After add: {updated.Items.Count} items, {updated.Total:C}");

var money1 = new Money(100m, "USD");
var money2 = new Money(100m, "USD");
Console.WriteLine($"Money equal: {money1 == money2}");
