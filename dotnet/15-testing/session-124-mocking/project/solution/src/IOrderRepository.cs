namespace OrderService124;

public interface IOrderRepository
{
    Task<Order?> GetByIdAsync(int id);
    Task SaveAsync(Order order);
    Task<IEnumerable<Order>> GetAllAsync();
}

public interface IEmailService
{
    Task SendConfirmationAsync(string email, string orderNumber);
}

public interface IPaymentGateway
{
    Task<PaymentResult> ChargeAsync(decimal amount, string cardToken);
}

public record PaymentResult(bool Success, string TransactionId, string? Error);

public class Order
{
    public int Id { get; set; }
    public string OrderNumber { get; set; } = "";
    public string CustomerEmail { get; set; } = "";
    public decimal Total { get; set; }
    public string Status { get; set; } = "Pending";
}
