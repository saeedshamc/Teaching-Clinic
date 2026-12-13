# جلسه ۱۲۳ — xUnit Testing Framework

## اهداف یادگیری
- چرا testing مهم است
- xUnit framework
- [Fact] و [Theory] attributes
- Assertions و test lifecycle
- Async testing
- Test organization

## پیش‌نیازها
- جلسات C# fundamentals

## مدت زمان پیشنهادی
۴۰ دقیقه

---

## ۱. چرا Testing؟

- Catch bugs early
- Refactor with confidence
- Documentation of expected behavior
- Prevent regressions

## ۲. xUnit Setup

```bash
dotnet new xunit -n Calculator.Tests
```

یا manual csproj:
```xml
<PackageReference Include="Microsoft.NET.Test.Sdk" Version="17.12.0" />
<PackageReference Include="xunit" Version="2.9.2" />
<PackageReference Include="xunit.runner.visualstudio" Version="2.8.2" />
```

## ۳. Basic Tests — [Fact]

```csharp
public class CalculatorTests
{
    private readonly Calculator _calculator = new();

    [Fact]
    public void Add_ReturnsSum()
    {
        Assert.Equal(5, _calculator.Add(2, 3));
    }

    [Fact]
    public void Divide_ByZero_ThrowsException()
    {
        Assert.Throws<DivideByZeroException>(() => _calculator.Divide(10, 0));
    }
}
```

## ۴. Parameterized Tests — [Theory]

```csharp
[Theory]
[InlineData(1, 2, 3)]
[InlineData(-1, 1, 0)]
[InlineData(0, 0, 0)]
public void Add_MultipleCases(int a, int b, int expected)
{
    Assert.Equal(expected, _calculator.Add(a, b));
}
```

## ۵. Assertions

```csharp
Assert.Equal(expected, actual);
Assert.NotEqual(a, b);
Assert.True(condition);
Assert.False(condition);
Assert.Null(obj);
Assert.NotNull(obj);
Assert.Empty(collection);
Assert.Contains(item, collection);
Assert.Throws<T>(action);
Assert.ThrowsAsync<T>(asyncAction);
```

## 6. Test Lifecycle

```csharp
public class MyTests : IDisposable
{
    private readonly MyService _service;

    public MyTests()
    {
        _service = new MyService(); // runs before each test
    }

    public void Dispose()
    {
        _service.Dispose(); // runs after each test
    }
}
```

یا با `IAsyncLifetime`:
```csharp
public class MyTests : IAsyncLifetime
{
    public Task InitializeAsync() { /* setup */ return Task.CompletedTask; }
    public Task DisposeAsync() { /* cleanup */ return Task.CompletedTask; }
}
```

## 7. Async Testing

```csharp
[Fact]
public async Task GetDataAsync_ReturnsData()
{
    var result = await _service.GetDataAsync();
    Assert.NotNull(result);
}
```

## 8. Test Organization

```
MyProject.Tests/
├── Unit/
│   ├── Services/
│   │   └── CalculatorTests.cs
│   └── Models/
│       └── PatientTests.cs
├── Integration/
│   └── ApiTests.cs
└── MyProject.Tests.csproj
```

## 9. Best Practices

- One assertion concept per test
- Descriptive test names: `Method_Scenario_ExpectedResult`
- Arrange-Act-Assert pattern
- Don't test private methods
- Keep tests fast and isolated
- Use [Theory] for multiple cases

## 10. پروژهٔ این جلسه

- Calculator class با tests
- [Fact] و [Theory] examples
- Assertions coverage
- Async test example

## جمع‌بندی
- xUnit = popular .NET test framework
- [Fact] = single test
- [Theory] = parameterized test
- Assert.* for verification
- dotnet test برای اجرا
- جلسهٔ بعد: Mocking
