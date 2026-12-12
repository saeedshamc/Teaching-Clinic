// پاسخ پروژهٔ جلسه ۳۴
public class OrderException : Exception
{
    public OrderException(string msg) : base(msg) { }
    public OrderException(string msg, Exception inner) : base(msg, inner) { }
}
public class EmptyCartException : OrderException { public EmptyCartException() : base("سبد خرید خالی است") { } }
public class InvalidItemException : OrderException { public InvalidItemException(string item) : base($"آیتم نامعتبر: {item}") { } }
public class PaymentFailedException : OrderException { public PaymentFailedException(string reason) : base($"پرداخت ناموفق: {reason}") { } }

public record OrderItem(string Name, decimal Price, int Qty);

public class OrderService
{
    public string PlaceOrder(List<OrderItem> cart, string paymentMethod)
    {
        if (cart.Count == 0) throw new EmptyCartException();
        if (cart.Any(i => i.Price <= 0 || i.Qty <= 0)) throw new InvalidItemException("قیمت یا تعداد نامعتبر");
        if (paymentMethod != "card" && paymentMethod != "cash") throw new PaymentFailedException("روش پرداخت نامعتبر");
        var total = cart.Sum(i => i.Price * i.Qty);
        return $"Order OK — Total: {total:C}";
    }
}

var service = new OrderService();

void TryOrder(string desc, List<OrderItem> cart, string pay)
{
    try { Console.WriteLine($"{desc}: {service.PlaceOrder(cart, pay)}"); }
    catch (OrderException ex) { Console.WriteLine($"{desc}: ❌ {ex.Message}"); }
}

TryOrder("سبد خالی", new(), "card");
TryOrder("آیتم نامعتبر", new() { new("Laptop", -100, 1) }, "card");
TryOrder("پرداخت بد", new() { new("Mouse", 25, 2) }, "bitcoin");
TryOrder("موفق", new() { new("Laptop", 1000, 1), new("Mouse", 25, 2) }, "card");
