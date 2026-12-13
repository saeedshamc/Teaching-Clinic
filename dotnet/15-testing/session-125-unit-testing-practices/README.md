# جلسه ۱۲۵ — Unit Testing Practices

## اهداف یادگیری
- Best practices برای unit tests
- Arrange-Act-Assert pattern
- Test naming conventions
- Edge cases و boundary testing
- Test coverage mindset
- Common testing mistakes

## پیش‌نیازها
- جلسات ۱۲۳ و ۱۲۴

## مدت زمان پیشنهادی
۴۰ دقیقه

---

## ۱. AAA Pattern

```csharp
[Fact]
public void Slugify_ValidInput_ReturnsSlug()
{
    // Arrange — setup test data
    var input = "Hello World!";

    // Act — execute the method
    var result = StringUtils.Slugify(input);

    // Assert — verify the result
    Assert.Equal("hello-world", result);
}
```

## ۲. Test Naming

```
MethodName_Scenario_ExpectedResult
```

Examples:
- `Add_TwoPositiveNumbers_ReturnsSum`
- `Divide_ByZero_ThrowsException`
- `IsValidEmail_NullInput_ReturnsFalse`
- `Truncate_LongText_ReturnsTruncated`

## ۳. Testing Edge Cases

```csharp
// Always test:
// - null inputs
// - empty strings
// - zero values
// - negative numbers
// - maximum/minimum boundaries
// - special characters
// - very large inputs
```

```csharp
[Theory]
[InlineData("", "")]        // empty
[InlineData(null, "")]      // null
[InlineData("   ", "")]     // whitespace
[InlineData("Hello!", "hello")]  // special chars
public void Slugify_EdgeCases(string? input, string expected)
{
    Assert.Equal(expected, StringUtils.Slugify(input!));
}
```

## ۴. What to Test

| Test | Don't Test |
|---|---|
| Public methods | Private methods |
| Business logic | Framework code |
| Edge cases | Trivial getters/setters |
| Error handling | External libraries |

## ۵. Common Mistakes

```csharp
// BAD: testing implementation details
Assert.Equal(3, service.InternalCounter); // fragile

// GOOD: testing behavior
Assert.Equal("expected result", service.GetResult()); // stable

// BAD: multiple unrelated assertions
Assert.Equal(5, calc.Add(2, 3));
Assert.Equal(10, calc.Multiply(2, 5));
Assert.True(calc.IsPrime(7));

// GOOD: one concept per test
Assert.Equal(5, calc.Add(2, 3)); // one test
```

## 6. Test Isolation

```csharp
// Each test should be independent
// No shared state between tests
// No order dependency

public class MyTests
{
    // Create fresh instance per test
    private readonly Calculator _calc = new();

    [Fact] public void Test1() { /* uses _calc */ }
    [Fact] public void Test2() { /* uses _calc — fresh instance */ }
}
```

## 7. Assertion Best Practices

```csharp
// Specific assertions
Assert.Equal(5, result);           // exact value
Assert.Equal(5.0, result, 2);       // with precision for doubles
Assert.Contains("error", message); // substring
Assert.Matches(@"\d{4}", code);    // regex
Assert.IsType<string>(result);     // type check
Assert.IsAssignableFrom<IDisposable>(obj); // type hierarchy
```

## 8. Test Coverage

```bash
# Generate coverage report
dotnet test --collect:"XPlat Code Coverage"

# View in browser
# Report generated in TestResults/*/coverage.cobertura.xml
```

## 9. Best Practices Summary

- AAA pattern always
- Descriptive names
- Test edge cases
- One concept per test
- Isolated tests
- Test behavior not implementation
- Fast tests
- Don't test framework code

## 10. پروژهٔ این جلسه

- StringUtils با comprehensive tests
- Edge cases coverage
- AAA pattern examples
- Naming conventions

## جمع‌بندی
- AAA = Arrange-Act-Assert
- Naming = Method_Scenario_Expected
- Edge cases = null, empty, boundaries
- One concept per test
- Behavior over implementation
- جلسهٔ بعد: Integration Testing
