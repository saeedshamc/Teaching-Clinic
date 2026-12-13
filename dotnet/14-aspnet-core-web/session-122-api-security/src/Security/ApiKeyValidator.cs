namespace ApiSecurity122.Security;

public interface IApiKeyValidator
{
    bool IsValid(string? apiKey);
}

public class ApiKeyValidator : IApiKeyValidator
{
    private readonly HashSet<string> _validKeys = new()
    {
        "clinic-api-key-12345",
        "partner-api-key-67890"
    };

    public bool IsValid(string? apiKey) =>
        apiKey != null && _validKeys.Contains(apiKey);
}
