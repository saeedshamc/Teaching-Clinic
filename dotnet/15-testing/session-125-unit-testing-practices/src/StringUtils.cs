namespace StringUtils125;

public static class StringUtils
{
    public static string Slugify(string input)
    {
        if (string.IsNullOrWhiteSpace(input)) return "";
        return string.Concat(input.Trim().ToLowerInvariant()
            .Select(c => char.IsLetterOrDigit(c) ? c : '-'))
            .Trim('-');
    }

    public static bool IsValidEmail(string email)
    {
        if (string.IsNullOrWhiteSpace(email)) return false;
        return email.Contains('@') && email.Contains('.') && !email.StartsWith('@');
    }

    public static string Truncate(string text, int maxLength)
    {
        if (string.IsNullOrEmpty(text)) return "";
        if (maxLength <= 0) throw new ArgumentOutOfRangeException(nameof(maxLength));
        return text.Length <= maxLength ? text : text[..maxLength];
    }

    public static int WordCount(string text) =>
        string.IsNullOrWhiteSpace(text) ? 0 : text.Split(' ', StringSplitOptions.RemoveEmptyEntries).Length;
}
