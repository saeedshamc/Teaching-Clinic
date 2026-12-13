using Moq;
using OrderService124;
using Xunit;

namespace OrderService124.Tests;

public class OrderProcessorTests
{
    private readonly Mock<IOrderRepository> _repoMock = new();
    private readonly Mock<IEmailService> _emailMock = new();
    private readonly Mock<IPaymentGateway> _paymentMock = new();
    private readonly OrderProcessor _processor;

    public OrderProcessorTests()
    {
        _processor = new OrderProcessor(_repoMock.Object, _emailMock.Object, _paymentMock.Object);
    }

    [Fact]
    public async Task ProcessOrderAsync_SuccessfulPayment_SavesOrderAndSendsEmail()
    {
        // Arrange
        var order = new Order { Id = 1, CustomerEmail = "test@example.com", Total = 100m };
        _paymentMock.Setup(p => p.ChargeAsync(100m, "token123"))
            .ReturnsAsync(new PaymentResult(true, "TXN-123", null));

        // Act
        var result = await _processor.ProcessOrderAsync(order, "token123");

        // Assert
        Assert.Equal("Paid", result.Status);
        Assert.StartsWith("ORD-", result.OrderNumber);
        _repoMock.Verify(r => r.SaveAsync(It.Is<Order>(o => o.Status == "Paid")), Times.Once);
        _emailMock.Verify(e => e.SendConfirmationAsync("test@example.com", result.OrderNumber), Times.Once);
    }

    [Fact]
    public async Task ProcessOrderAsync_PaymentFails_DoesNotSaveOrSendEmail()
    {
        // Arrange
        var order = new Order { Id = 2, CustomerEmail = "fail@example.com", Total = 50m };
        _paymentMock.Setup(p => p.ChargeAsync(50m, "bad-token"))
            .ReturnsAsync(new PaymentResult(false, "", "Card declined"));

        // Act
        var result = await _processor.ProcessOrderAsync(order, "bad-token");

        // Assert
        Assert.Equal("PaymentFailed", result.Status);
        _repoMock.Verify(r => r.SaveAsync(It.IsAny<Order>()), Times.Never);
        _emailMock.Verify(e => e.SendConfirmationAsync(It.IsAny<string>(), It.IsAny<string>()), Times.Never);
    }

    [Fact]
    public async Task GetOrderAsync_DelegatesToRepository()
    {
        // Arrange
        var expected = new Order { Id = 5, Status = "Paid" };
        _repoMock.Setup(r => r.GetByIdAsync(5)).ReturnsAsync(expected);

        // Act
        var result = await _processor.GetOrderAsync(5);

        // Assert
        Assert.Equal(expected, result);
        _repoMock.Verify(r => r.GetByIdAsync(5), Times.Once);
    }

    [Fact]
    public async Task ProcessOrderAsync_ChargesCorrectAmount()
    {
        // Arrange
        var order = new Order { Id = 3, Total = 250.50m, CustomerEmail = "x@y.com" };
        _paymentMock.Setup(p => p.ChargeAsync(250.50m, It.IsAny<string>()))
            .ReturnsAsync(new PaymentResult(true, "TXN", null));

        // Act
        await _processor.ProcessOrderAsync(order, "any-token");

        // Assert
        _paymentMock.Verify(p => p.ChargeAsync(250.50m, It.IsAny<string>()), Times.Once);
    }
}
