namespace OrderService124;

public class OrderProcessor
{
    private readonly IOrderRepository _repository;
    private readonly IEmailService _emailService;
    private readonly IPaymentGateway _paymentGateway;

    public OrderProcessor(IOrderRepository repository, IEmailService emailService,
        IPaymentGateway paymentGateway)
    {
        _repository = repository;
        _emailService = emailService;
        _paymentGateway = paymentGateway;
    }

    public async Task<Order> ProcessOrderAsync(Order order, string cardToken)
    {
        var payment = await _paymentGateway.ChargeAsync(order.Total, cardToken);
        if (!payment.Success)
        {
            order.Status = "PaymentFailed";
            return order;
        }

        order.Status = "Paid";
        order.OrderNumber = $"ORD-{DateTime.UtcNow:yyyyMMdd}-{order.Id}";
        await _repository.SaveAsync(order);
        await _emailService.SendConfirmationAsync(order.CustomerEmail, order.OrderNumber);
        return order;
    }

    public async Task<Order?> GetOrderAsync(int id) => await _repository.GetByIdAsync(id);
}
