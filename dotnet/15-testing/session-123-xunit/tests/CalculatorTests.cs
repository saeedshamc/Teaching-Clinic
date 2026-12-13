using Calculator123;
using Xunit;

namespace Calculator123.Tests;

public class CalculatorTests
{
    private readonly Calculator _calculator = new();

    [Fact]
    public void Add_ReturnsSum()
    {
        Assert.Equal(5, _calculator.Add(2, 3));
    }

    [Theory]
    [InlineData(1, 2, 3)]
    [InlineData(-1, 1, 0)]
    [InlineData(0, 0, 0)]
    [InlineData(100, 200, 300)]
    public void Add_MultipleCases(int a, int b, int expected)
    {
        Assert.Equal(expected, _calculator.Add(a, b));
    }

    [Fact]
    public void Divide_ByZero_ThrowsException()
    {
        Assert.Throws<DivideByZeroException>(() => _calculator.Divide(10, 0));
    }

    [Fact]
    public void Divide_ReturnsCorrectResult()
    {
        Assert.Equal(2.5, _calculator.Divide(5, 2));
    }

    [Theory]
    [InlineData(2, true)]
    [InlineData(3, true)]
    [InlineData(4, false)]
    [InlineData(17, true)]
    [InlineData(1, false)]
    public void IsPrime_ReturnsExpectedResult(int number, bool expected)
    {
        Assert.Equal(expected, _calculator.IsPrime(number));
    }

    [Fact]
    public async Task AddAsync_CompletesSuccessfully()
    {
        await Task.CompletedTask;
        Assert.Equal(4, _calculator.Add(2, 2));
    }
}
