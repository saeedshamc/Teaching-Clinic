# جلسه ۱۲۴ — Mocking با Moq

## اهداف یادگیری
- Mocking چیست و چرا
- Moq framework
- Mock setup و verification
- It.IsAny و It.Is matchers
- Times.Once/Never verification
- Mocking dependencies در unit tests

## پیش‌نیازها
- جلسهٔ ۱۲۳

## مدت زمان پیشنهادی
۴۰ دقیقه

---

## ۱. Mocking چیست؟

Mock = fake object که behavior کنترل‌شده دارد — برای تست بدون dependencies واقعی:

```csharp
var mockRepo = new Mock<IOrderRepository>();
var processor = new OrderProcessor(mockRepo.Object, ...);
```

## ۲. Moq Basics

```csharp
var mock = new Mock<IEmailService>();

// Setup return value
mock.Setup(e => e.SendConfirmationAsync("test@example.com", "ORD-123"))
    .Returns(Task.CompletedTask);

// Setup with any args
mock.Setup(e => e.SendConfirmationAsync(It.IsAny<string>(), It.IsAny<string>()))
    .Returns(Task.CompletedTask);

// Use the mock
var service = mock.Object;
```

## ۳. Verification

```csharp
// Verify method was called once
mock.Verify(e => e.SendConfirmationAsync(It.IsAny<string>(), It.IsAny<string>()), Times.Once);

// Verify method was never called
mock.Verify(e => e.SendConfirmationAsync(It.IsAny<string>(), It.IsAny<string>()), Times.Never);

// Verify with specific args
mock.Verify(e => e.SendConfirmationAsync("test@example.com", "ORD-123"), Times.Once);
```

## ۴. Matchers

```csharp
It.IsAny<string>()           // any string
It.Is<string>(s => s.Contains("@"))  // predicate
It.Is<int>(i => i > 0)       // predicate
It.Is<Order>(o => o.Total > 100)     // complex object
```

## ۵. Setup Variants

```csharp
// Return value
mock.Setup(r => r.GetByIdAsync(5)).ReturnsAsync(order);

// Throw exception
mock.Setup(r => r.GetByIdAsync(-1)).ThrowsAsync(new ArgumentException());

// Callback
mock.Setup(e => e.SendAsync(It.IsAny<string>()))
    .Callback<string>(msg => capturedMessage = msg)
    .Returns(Task.CompletedTask);

// Sequence (different returns each call)
mock.SetupSequence(r => r.GetNextId())
    .Returns(1)
    .Returns(2)
    .Returns(3);
```

## ۶. Mock vs Stub vs Fake

| Term | Description |
|---|---|
| **Mock** | Verifies interactions |
| **Stub** | Returns predefined data |
| **Fake** | Working implementation (e.g., in-memory DB) |

Moq primarily does mocks and stubs.

## ۷. Mocking در Actionهای ما

```csharp
// Before: hard to test
public class OrderProcessor
{
    private readonly IOrderRepository _repo = new SqlOrderRepository(); // hardcoded
}

// After: testable
public class OrderProcessor
{
    private readonly IOrderRepository _repo;
    public OrderProcessor(IOrderRepository repo) => _repo = repo; // injected
}
```

## ۸. Best Practices

- Mock interfaces, not concrete classes
- Verify important interactions
- Don't over-verify — test behavior not implementation
- Use It.IsAny for irrelevant args
- Keep mocks simple — complex setups mean complex design

## ۹. پروژهٔ این جلسه

- OrderProcessor با mocked dependencies
- Payment success/failure scenarios
- Verification of calls
- Matchers usage

## جمع‌بندی
- Mocking = fake dependencies for testing
- Moq = popular mocking framework
- Setup returns, Verify interactions
- It.IsAny/It.Is for flexible matching
- جلسهٔ بعد: Unit Testing Practices
