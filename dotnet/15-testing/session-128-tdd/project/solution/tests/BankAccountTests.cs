using BankAccount128;
using Xunit;

namespace BankAccount128.Tests;

public class BankAccountTests
{
    [Fact]
    public void Constructor_SetsAccountNumberAndBalance()
    {
        var account = new BankAccount("12345", 100m);
        Assert.Equal("12345", account.AccountNumber);
        Assert.Equal(100m, account.Balance);
    }

    [Fact]
    public void Deposit_PositiveAmount_IncreasesBalance()
    {
        var account = new BankAccount("12345", 100m);
        account.Deposit(50m);
        Assert.Equal(150m, account.Balance);
    }

    [Theory]
    [InlineData(0)]
    [InlineData(-10)]
    public void Deposit_NonPositiveAmount_ThrowsException(decimal amount)
    {
        var account = new BankAccount("12345");
        Assert.Throws<ArgumentException>(() => account.Deposit(amount));
    }

    [Fact]
    public void Withdraw_SufficientFunds_DecreasesBalance()
    {
        var account = new BankAccount("12345", 100m);
        account.Withdraw(30m);
        Assert.Equal(70m, account.Balance);
    }

    [Fact]
    public void Withdraw_InsufficientFunds_ThrowsException()
    {
        var account = new BankAccount("12345", 50m);
        Assert.Throws<InsufficientFundsException>(() => account.Withdraw(100m));
    }

    [Theory]
    [InlineData(0)]
    [InlineData(-5)]
    public void Withdraw_NonPositiveAmount_ThrowsException(decimal amount)
    {
        var account = new BankAccount("12345", 100m);
        Assert.Throws<ArgumentException>(() => account.Withdraw(amount));
    }

    [Fact]
    public void Transfer_ValidAmount_MovesMoneyBetweenAccounts()
    {
        var from = new BankAccount("111", 100m);
        var to = new BankAccount("222", 0m);

        from.Transfer(to, 40m);

        Assert.Equal(60m, from.Balance);
        Assert.Equal(40m, to.Balance);
    }

    [Fact]
    public void Transfer_InsufficientFunds_ThrowsException()
    {
        var from = new BankAccount("111", 10m);
        var to = new BankAccount("222", 0m);

        Assert.Throws<InsufficientFundsException>(() => from.Transfer(to, 50m));
        Assert.Equal(10m, from.Balance);
        Assert.Equal(0m, to.Balance);
    }
}
