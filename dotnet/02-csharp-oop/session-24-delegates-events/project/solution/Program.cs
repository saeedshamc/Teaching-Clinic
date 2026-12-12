// پاسخ پروژهٔ جلسه ۲۴
public interface IEvent { }
public record OrderPlaced(int OrderId, decimal Total) : IEvent;
public record PaymentReceived(int OrderId, decimal Amount) : IEvent;
public record ShipmentDelivered(int OrderId, string TrackingNo) : IEvent;

public class EventBus
{
    private readonly Dictionary<Type, Delegate> _handlers = new();
    public void Subscribe<T>(Action<T> handler) where T : IEvent
    {
        var t = typeof(T);
        if (_handlers.TryGetValue(t, out var existing))
            _handlers[t] = Delegate.Combine(existing, handler);
        else _handlers[t] = handler;
    }
    public void Publish<T>(T evt) where T : IEvent
    {
        if (_handlers.TryGetValue(typeof(T), out var d)) ((Action<T>)d)(evt);
    }
}

var bus = new EventBus();
bus.Subscribe<OrderPlaced>(e => Console.WriteLine($"📋 سفارش #{e.OrderId} ثبت شد — {e.Total:C}"));
bus.Subscribe<PaymentReceived>(e => Console.WriteLine($"💰 پرداخت #{e.OrderId}: {e.Amount:C}"));
bus.Subscribe<ShipmentDelivered>(e => Console.WriteLine($"🚚 مرسوله #{e.OrderId} ارسال شد — {e.TrackingNo}"));
bus.Subscribe<IEvent>(e => { }); // marker — برای demo

bus.Publish(new OrderPlaced(101, 250.50m));
bus.Publish(new PaymentReceived(101, 250.50m));
bus.Publish(new ShipmentDelivered(101, "IR123456789"));
