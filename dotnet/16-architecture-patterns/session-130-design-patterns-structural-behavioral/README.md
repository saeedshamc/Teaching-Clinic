# جلسه ۱۳۰ — Design Patterns: Structural و Behavioral

## اهداف یادگیری
- Structural patterns: Adapter, Decorator
- Behavioral patterns: Observer, Strategy
- Composition vs Inheritance
- Design pattern selection

## پیش‌نیازها
- جلسهٔ ۱۲۹

## مدت زمان پیشنهادی
۴۵ دقیقه

---

## ۱. Structural Patterns

الگوهایی برای object composition — چگونه objects ترکیب می‌شوند.

## ۲. Adapter

سازگاری interface‌های incompatible:

```csharp
// Legacy
public class LegacyPrinter { public void PrintLegacy(string text) { } }

// Modern interface
public interface IPrinter { void Print(string text); }

// Adapter
public class PrinterAdapter : IPrinter
{
    private readonly LegacyPrinter _legacy;
    public PrinterAdapter(LegacyPrinter legacy) => _legacy = legacy;
    public void Print(string text) => _legacy.PrintLegacy(text);
}
```

**Use:** Third-party libraries, legacy code integration.

## 3. Decorator

Add behavior without modifying class:

```csharp
public interface ICoffee { string GetDescription(); decimal GetCost(); }

public abstract class CoffeeDecorator : ICoffee
{
    protected readonly ICoffee _coffee;
    public CoffeeDecorator(ICoffee coffee) => _coffee = coffee;
    public virtual string GetDescription() => _coffee.GetDescription();
    public virtual decimal GetCost() => _coffee.GetCost();
}

public class MilkDecorator : CoffeeDecorator
{
    public MilkDecorator(ICoffee coffee) : base(coffee) { }
    public override string GetDescription() => _coffee.GetDescription() + ", milk";
    public override decimal GetCost() => _coffee.GetCost() + 0.50m;
}
```

```csharp
var coffee = new SugarDecorator(new MilkDecorator(new SimpleCoffee()));
// "Simple coffee, milk, sugar" = $2.70
```

**Use:** Adding features dynamically — logging, caching, validation.

## 4. Behavioral Patterns

الگوهایی برای object interaction — چگونه objects communicate.

## 5. Observer

One-to-many dependency — state changes notify observers:

```csharp
public interface IObserver { void Update(int temperature); }
public interface IObservable { void Attach(IObserver o); void Notify(); }

public class WeatherStation : IObservable
{
    private readonly List<IObserver> _observers = new();
    private int _temperature;

    public void SetTemperature(int temp)
    {
        _temperature = temp;
        foreach (var o in _observers) o.Update(temp);
    }
}
```

**Use:** Event systems, pub/sub, UI updates.

## 6. Strategy

Define family of algorithms, make interchangeable:

```csharp
public interface IPaymentStrategy { void Pay(decimal amount); }

public class PaymentProcessor
{
    private IPaymentStrategy? _strategy;
    public void SetStrategy(IPaymentStrategy strategy) => _strategy = strategy;
    public void ProcessPayment(decimal amount) => _strategy?.Pay(amount);
}

// Usage
processor.SetStrategy(new CreditCardPayment());
processor.ProcessPayment(100);
processor.SetStrategy(new PayPalPayment());
processor.ProcessPayment(50);
```

**Use:** Multiple algorithms for same task — sorting, payment, compression.

## 7. Comparison

| Pattern | Category | Purpose |
|---|---|---|
| Adapter | Structural | Interface compatibility |
| Decorator | Structural | Add behavior dynamically |
| Observer | Behavioral | Notify on state change |
| Strategy | Behavioral | Interchangeable algorithms |

## 8. Best Practices

- Prefer composition over inheritance
- Use patterns to solve real problems
- Don't force patterns where not needed
- Modern C# features simplify patterns
- Consider built-in alternatives (events, delegates)

## 9. پروژهٔ این جلسه

- Printer adapter
- Coffee decorator chain
- Weather observer
- Payment strategy

## جمع‌بندی
- Structural = composition patterns
- Behavioral = interaction patterns
- Adapter = interface bridge
- Decorator = add features
- Observer = pub/sub
- Strategy = algorithm selection
- جلسهٔ بعد: Clean Architecture
