namespace Patterns130.Behavioral;

public interface IPaymentStrategy
{
    void Pay(decimal amount);
}

public class CreditCardPayment : IPaymentStrategy
{
    public void Pay(decimal amount) =>
        Console.WriteLine($"Paid ${amount} with credit card");
}

public class PayPalPayment : IPaymentStrategy
{
    public void Pay(decimal amount) =>
        Console.WriteLine($"Paid ${amount} with PayPal");
}

public class CryptoPayment : IPaymentStrategy
{
    public void Pay(decimal amount) =>
        Console.WriteLine($"Paid ${amount} with crypto");
}

public class PaymentProcessor
{
    private IPaymentStrategy? _strategy;

    public void SetStrategy(IPaymentStrategy strategy) => _strategy = strategy;

    public void ProcessPayment(decimal amount)
    {
        if (_strategy == null) throw new InvalidOperationException("No payment strategy set");
        _strategy.Pay(amount);
    }
}
