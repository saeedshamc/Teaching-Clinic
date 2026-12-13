using StringUtils125;
using Xunit;

namespace StringUtils125.Tests;

// AAA pattern: Arrange - Act - Assert
// Naming: Method_Scenario_ExpectedResult
public class StringUtilsTests
{
    [Fact]
    public void Slugify_ValidInput_ReturnsSlug()
    {
        var input = "Hello World!";
        var result = StringUtils.Slugify(input);
        Assert.Equal("hello-world", result);
    }

    [Theory]
    [InlineData("", "")]
    [InlineData(null, "")]
    [InlineData("   ", "")]
    public void Slugify_EmptyOrNull_ReturnsEmpty(string? input, string expected)
    {
        Assert.Equal(expected, StringUtils.Slugify(input!));
    }

    [Fact]
    public void Slugify_SpecialCharacters_ReplacesWithDashes()
    {
        Assert.Equal("hello-world-123", StringUtils.Slugify("Hello World 123!"));
    }

    [Theory]
    [InlineData("user@example.com", true)]
    [InlineData("test.user@domain.org", true)]
    [InlineData("invalid", false)]
    [InlineData("@domain.com", false)]
    [InlineData("", false)]
    [InlineData(null, false)]
    public void IsValidEmail_VariousInputs_ReturnsExpected(string? email, bool expected)
    {
        Assert.Equal(expected, StringUtils.IsValidEmail(email!));
    }

    [Fact]
    public void Truncate_ShortText_ReturnsOriginal()
    {
        Assert.Equal("Hello", StringUtils.Truncate("Hello", 10));
    }

    [Fact]
    public void Truncate_LongText_ReturnsTruncated()
    {
        Assert.Equal("Hello", StringUtils.Truncate("Hello World", 5));
    }

    [Fact]
    public void Truncate_ZeroMaxLength_ThrowsException()
    {
        Assert.Throws<ArgumentOutOfRangeException>(() => StringUtils.Truncate("test", 0));
    }

    [Theory]
    [InlineData("Hello world", 2)]
    [InlineData("One two three four", 4)]
    [InlineData("", 0)]
    [InlineData("   ", 0)]
    [InlineData("single", 1)]
    public void WordCount_VariousInputs_ReturnsExpectedCount(string text, int expected)
    {
        Assert.Equal(expected, StringUtils.WordCount(text));
    }
}
